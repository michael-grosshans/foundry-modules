/// <reference path="./pf2e.d.ts" />
/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />

const run = async () => {
    const DRoll : typeof DamageRoll= CONFIG.Dice.rolls.find((r) => r.name === "DamageRoll") as any as typeof DamageRoll;
    if (!DRoll) {
        return;
    }
    // todo: better selector
    const kineticist: CharacterPF2e = (game.actors.filter((e: any) => e.class?.name === 'Kineticist' && e.ownership?.[game.userId] > 2)[0] as any);

    const until = (checkFn: () => boolean, timeout: number = 30000, interval: number = 250) => {
        return new Promise((resolve, reject) => {
            const start = Date.now();

            const timer = setInterval(() => {
                if (checkFn()) {
                    clearInterval(timer);
                    resolve(true);
                } else if (Date.now() - start >= timeout) {
                    clearInterval(timer);
                    reject(new Error('Timeout error'))
                }
            }, interval);
        });
    }

    function actorFeat(actor: CharacterPF2e, feat: string) {
        return actor?.itemTypes?.feat?.find((c: FeatPF2e) => feat === c.slug)
    }

    const getDataEBRoll = async (eb: ElementalBlastConfig): Promise<DamageType | undefined> => {
        const selected = eb.damageTypes.filter(d => d.selected);
        if (selected.length == 1) {
            return selected[0].value;
        }
    }

    const twoElementInfusion = async (actor: CharacterPF2e) => {
        if (!actor) {
            ui.notifications.info("Please select 1 token");
            return;
        }

        const feat = actorFeat(actor, "two-element-infusion");
        if (!feat) {
            ui.notifications.warn(`${actor.name} does not have Two-Element Infusion!`);
            return;
        }

        let eb = new game.pf2e.ElementalBlast(actor)
        if (eb.configs.length < 2) {
            ui.notifications.info(`Need to have two elements`);
            return
        }

        const onSelected = async (mapIncreases: number, melee: boolean, element1: ElementalBlastConfig, element2: ElementalBlastConfig) => {
            type ActiveDamageType = {
                damageType: DamageType;
                element: KineticistElement;
            }
            let damageTypes: ActiveDamageType[] = [];
            let r1 = await getDataEBRoll(element1);
            if (!r1) {
                ui.notifications.info(`Select Damage Type in Character Sheet`);
                return
            }
            damageTypes.push({damageType: r1, element: element1.element})
            let r2 = await getDataEBRoll(element2);
            if (!r2) {
                ui.notifications.info(`Select Damage Type in Character Sheet`);
                return
            }
            damageTypes.push({damageType: r2, element: element2.element})


            const damageConfig = element1.dieFaces > element2.dieFaces ? element1 : element2;
            const templateDamage = damageTypes.find(dt => dt.element === damageConfig.element)!
            const primary = damageTypes.find(dt => dt.element === element1.element)!
            const secondary = damageTypes.find(dt => dt.element === element2.element)!

            const damageMessages: ChatMessage[] = []

            const PD = (cm: ChatMessage) => {
                if ((cm.author.id || cm.user.id) === game.userId && cm.isDamageRoll) {
                    damageMessages.push(cm);
                    return false;
                }
            }

            const hookId = Hooks.on('preCreateChatMessage', PD);
            try {
                let res = await eb.attack({...templateDamage, melee, mapIncreases})
                if (!res) {
                    Hooks.off('preCreateChatMessage', hookId);
                    return
                }

                await until(() => damageMessages.length >= 1);

                if (damageMessages.length === 0) {
                    Hooks.off('preCreateChatMessage', hookId);
                    console.log(`Damage Message was skipped for attack`);
                    console.log(res);
                    return
                }

                console.log(`Damage Message is`);
                console.log(damageMessages);

                let total = damageMessages[0].rolls[0].total
                let diceRolls = damageMessages[0].rolls[0].dice.map(dice =>
                    dice.results.map(r => `<li class="roll die d${dice.faces}">${r.result}</li>`).join('')).join('');
                console.log(total);
                console.log(damageMessages[0].rolls[0].dice);
                const flavor = `
                    <div class="dice-tooltip">
                        <div class="dice">
                            <ol class="dice-rolls">                    
                               ${diceRolls}
                            </ol>
                        </div>
                    </div>
                `

                let fDamage = Math.ceil(total / 2);

                let systemFlags: Record<string, any> = foundry.utils.deepClone(damageMessages[0].flags.pf2e);
                const addDamageType = templateDamage.element === primary.element ? secondary : primary;
                let r = new DRoll(`${fDamage}[${primary.damageType}],${total - fDamage}[${secondary.damageType}]`);
                r.evaluateSync()
                r.toMessage({
                    speaker: damageMessages[0].speaker,
                    flavor: flavor,
                    flags: {
                        pf2e: {
                            context: systemFlags.context,
                            origin: {
                                actor: systemFlags.origin.actor,
                                rollOptions: [
                                    ...systemFlags.origin.rollOptions,
                                    `item:damage:type:${addDamageType.damageType}`,
                                    `"origin:item:trait:${addDamageType.damageType}`,
                                ],
                                type: systemFlags.origin.type
                            },
                            target: systemFlags.target
                        }
                    }
                })

            } finally {
                Hooks.off('preCreateChatMessage', hookId);
            }
        }
        const callback = (value: number) => (_: any, button: any, __: any) => ({
            melee: button.form.elements["melee"].checked,
            el1: button.form.elements["element1"].value,
            el2: button.form.elements["element2"].value,
            mapIncreases: value,
        });

        const getOptions = (index: number) => {
            return eb.configs.map((val, i) => ` <option value="${val.element}" ${i === index ? 'selected="selected"' : ''}>${game.i18n.localize(val.label)}</option>`).join('\n')
        }
        await new foundry.applications.api.DialogV2({
            window: {title: "Activities"},
            content: `
            <p>
                Melee: ${eb.infusion?.traits.melee.join(',') || ''}<br>
                Ranged: ${eb.infusion?.traits.ranged.join(',') || ''}<br>
            </p>
            <label for="melee">Melee Attack</label>
            <input type="checkbox" id="melee" checked>
            <label for="element1">Element 1</label>
            <select id="element1">
                ${getOptions(0)}
            </select>
            <br/>            
            <label for="element2">Element 2</label>
            <select id="element2">
                ${getOptions(1)}
            </select>
            <br/>            
            `,
            buttons: [
                {action: "0", label: "No MAP", callback: callback(0)},
                {action: "1", label: "MAP -5(-4 for agile)", callback: callback(1)},
                {action: "2", label: "MAP -10(-8 for agile)", callback: callback(2)},
            ],
            submit: async result => {
                onSelected(result.mapIncreases, result.melee, eb.configs.find((cfg) => cfg.element === result.el1)!, eb.configs.find((cfg) => cfg.element === result.el2)!).then();
            }
        }).render({force: true});
    }

    await twoElementInfusion(kineticist);
}
run().then();

/*
Lots 1; Cost 28 RP, 10 Lumber, 6 LuxuriesConstruction Trade (expert) DC 22Upgrade From General StoreUpgrade To Magic ShopItem Bonus +1 item bonus to Establish Trade AgreementEffects A luxury store must be built on a block that has either a mansion or a noble villa. Treat the settlement's level as one level higher than its actual level for determining what luxury-themed magic items (subject to GM approval) are readily available for sale in that settlement. This effect stacks up to three times and overlaps with other stores that function in this way for more specific categories of magic items.
 */