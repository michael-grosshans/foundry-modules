/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />
const registerActivitiesMacro = async () => {
    const treasureJournalPage = "Compendium.pf2e.journals.S55aqwWIzpQRFhcq.JournalEntryPage.Ly8l2GT6dbvuY3A2"

    // Cleanup Macros & Directory
    const scope = 'forge-vtt-shared-compendiums-michaelspf2e-compendium'
    const keyIsEffectMacro = 'kingdom-effect-macros'

    const existingMacros = Macros.instance.contents.filter(macro => macro.getFlag(scope, keyIsEffectMacro) !== undefined);
    if (existingMacros.length > 0) {
        await Promise.all(existingMacros.map((macro => macro.delete())));
    }

    const existingFolder = Folders.instance.contents.filter(folder => folder.getFlag(scope, keyIsEffectMacro) !== undefined);
    if (existingFolder.length > 0) {
        await Promise.all(existingFolder.map((folder => folder.delete())));
    }

    const createdFolder = await Folder.create({
        name: "Kingdom Effect Macros",
        type: "Macro",
        flags: {[scope]: {[keyIsEffectMacro]: true}}
    });

    let registerPhase = true;
    const macros: Record<string, string> = {}
    const registeredMacros: Record<string, Macro> = {}

    const generateEffectButton = (data: { name: string, modifiers: Partial<KingdomModifier>[] }) => {
        const modStr = data.modifiers
            .map((mod): KingdomModifier => ({
                name: data.name,
                consumedAfterRoll: mod.consumedAfterRoll || false,
                phase: mod.phase,
                type: mod.type || "untyped",
                applyIf: mod.applyIf || [],
                turns: mod.turns,
                enabled: mod.enabled === undefined ? true : mod.enabled,
                value: mod.value || 0
            }))
            .map(mod => JSON.stringify(mod))
            .join(",")
        const script = `
const sheet = game.actors.filter(a => a.flags["pf2e-kingmaker-tools"] && a.flags["pf2e-kingmaker-tools"]["kingdom-sheet"])[0];
if (!sheet) {
    ui.notifications.warn("No party sheet found!");
}

const kingdom = sheet.flags["pf2e-kingmaker-tools"]["kingdom-sheet"];
sheet.update({flags: {"pf2e-kingmaker-tools": {"kingdom-sheet": {modifiers: [...kingdom.modifiers,...[${modStr}]]}}}})    
        `
        if (registerPhase) {
            if (macros[data.name]) {
                ui.notifications.warn(`Macro ${data.name} registered twice`);
            } else {
                macros[data.name] = script;
            }
            return '';
        } else {
            return registeredMacros[data.name].link;
        }
    }


    const generateRuinChoice = (value: string) => `
<p style="margin-left: 15px"><b>Choose: </b>
${generateGainButton({mode: "gain", value: value, type: "corruption", turn: "now"})}
${generateGainButton({mode: "gain", value: value, type: "crime", turn: "now"})}
${generateGainButton({mode: "gain", value: value, type: "decay", turn: "now"})}
${generateGainButton({mode: "gain", value: value, type: "strife", turn: "now"})}
</p>
`;
    const generateGainButton = (data: {
        mode: "gain" | "lose",
        value: string,
        type: Commodity | Ruin | OtherResources,
        turn: 'now' | 'next'
    }) => {
        const modeStr = data.mode === "gain" ? "Gain" : "Lose";
        let typeStr;
        switch (data.type) {
            case "resource-dice":
                typeStr = "Resource Dice"
                break;
            case "rolled-resource-dice":
                typeStr = "Rolled Resource Dice"
                break;
            case "resource-points":
                typeStr = "Resource Point"
                break;
            case "creative-solution":
                typeStr = "Creative Solution"
                break;
            case "supernatural-solution":
                typeStr = "Supernatural Solution"
                break;
            default:
                typeStr = data.type.charAt(0)!.toUpperCase() + data.type.slice(1)
                break;
        }
        const when = data.turn === "now" ? "" : " next Turn"
        const dataTypeStr = data.type == 'rolled-resource-dice' ? 'rolledResourceDice' : data.type;
        return `<button style="line-height: 1; padding: 3px" type="button" class="km-gain-lose" data-type="${dataTypeStr}" data-mode="${data.mode}" data-turn="${data.turn}" data-multiple="false" data-value="${data.value}">${modeStr} ${data.value} ${typeStr}${when}</button>`
    }

    const createActivities = (): Activity[] => [
        /*
         * Bonus (All)
         */
        {
            "id": "my-boost-stability",
            "oncePerRound": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Bonus: Boost Stability [Economy, Loyalty] ",
            "skills": {
                // economy
                "exploration": 0,
                "industry": 0,
                "boating": 0,
                "trade": 0,
                // loyalty
                "statecraft": 0,
                "politics": 0,
                "intrigue": 0,
                "warfare": 0,
            },
            "description": `You try to boost your stability. Attempt a basic check. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}. You can only boost one attribute at the same time.`,
            "criticalSuccess": {
                "msg": `Your attempt boost was incredibly successful! For the remainder of the Kingdom turn, gain a +2 circumstance bonus to Stability-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["stability"]]}],
                        value: 2
                    }], name: "Boost Stability: Critical Success"
                })}.`,
            },
            "success": {
                "msg": `Your attempt boost was successful. For the remainder of the Kingdom turn, gain a +1 circumstance bonus to Stability-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["stability"]]}],
                        value: 1
                    }], name: "Boost Stability: Success"
                })}.`,
            },
            "failure": {
                "msg": `Your attempt failed.`,
            },
            "criticalFailure": {
                "msg": `Your attempt failed completely. ${generateGainButton({
                    mode: "gain",
                    type: "decay",
                    value: "1",
                    turn: "now"
                })}.`,
            },
        },
        {
            "description": `You try to boost your culture. Attempt a basic check. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}. You can only boost one attribute at the same time.`,
            "criticalSuccess": {
                "msg": `Your attempt boost was incredibly successful! For the remainder of the Kingdom turn, gain a +2 circumstance bonus to Culture-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["culture"]]}],
                        value: 2
                    }], name: "Boost Culture: Critical Success"
                })}.`,
            },
            "success": {
                "msg": `Your attempt boost was successful. For the remainder of the Kingdom turn, gain a +1 circumstance bonus to Culture-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["culture"]]}],
                        value: 1
                    }], name: "Boost Culture: Success"
                })}.`,
            },
            "failure": {
                "msg": `Your attempt failed.`,
            },
            "criticalFailure": {
                "msg": `Your attempt failed completely. ${generateGainButton({
                    mode: "gain",
                    type: "corruption",
                    value: "1",
                    turn: "now"
                })}.`,
            },
            "dc": "control",
            "title": "Bonus: Boost Culture [Stability, Loyalty]",
            "id": "my-boost-culture",
            "skills": {
                // stability
                "engineering": 0,
                "defense": 0,
                "wilderness": 0,
                "agriculture": 0,
                // loyalty
                "statecraft": 0,
                "politics": 0,
                "intrigue": 0,
                "warfare": 0,
            },
            "phase": "leadership",
            "oncePerRound": false,
            "enabled": true
        },
        {
            "id": "my-boost-economy",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Bonus: Boost Economy [Culture, Stability]",
            "description": `You try to boost your economy. Attempt a basic check. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}. You can only boost one attribute at the same time.`,
            "skills": {
                // culture
                "arts": 0,
                "folklore": 0,
                "scholarship": 0,
                "magic": 0,
                // stability
                "engineering": 0,
                "defense": 0,
                "wilderness": 0,
                "agriculture": 0,
            },
            "criticalSuccess": {
                "msg": `Your attempt boost was incredibly successful! For the remainder of the Kingdom turn, gain a +2 circumstance bonus to Economy-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["economy"]]}],
                        value: 2
                    }], name: "Boost Economy: Critical Success"
                })}.`,
            },
            "success": {
                "msg": `Your attempt boost was successful. For the remainder of the Kingdom turn, gain a +1 circumstance bonus to Economy-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["economy"]]}],
                        value: 1
                    }], name: "Boost Economy: Success"
                })}.`,
            },
            "failure": {
                "msg": `Your attempt failed.`,
            },
            "criticalFailure": {
                "msg": `Your attempt failed completely. ${generateGainButton({
                    mode: "gain",
                    type: "crime",
                    value: "1",
                    turn: "now"
                })}.`,
            }
        },
        {
            "id": "my-boost-loyalty",
            "oncePerRound": false,
            "fortune": false,
            "enabled": false,
            "phase": "leadership",
            "dc": "control",
            "title": "Bonus: Boost Loyalty [Culture, Economy]",
            "description": `You try to boost your loyalty. Attempt a basic check. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}. You can only boost one attribute at the same time.`,
            "skills": {
                // culture
                "arts": 0,
                "folklore": 0,
                "scholarship": 0,
                "magic": 0,
                // economy
                "exploration": 0,
                "industry": 0,
                "boating": 0,
                "trade": 0,
            },
            "criticalSuccess": {
                "msg": `Your attempt boost was incredibly successful! For the remainder of the Kingdom turn, gain a +2 circumstance bonus to Loyalty-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["loyalty"]]}],
                        value: 2
                    }], name: "Boost Loyalty: Critical Success"
                })}.`,
            },
            "success": {
                "msg": `Your attempt boost was successful. For the remainder of the Kingdom turn, gain a +1 circumstance bonus to Loyalty-based checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 1,
                        applyIf: [{in: ["@ability", ["loyalty"]]}],
                        value: 1
                    }], name: "Boost Loyalty: Success"
                })}.`,
            },
            "failure": {
                "msg": `Your attempt failed.`,
            },
            "criticalFailure": {
                "msg": `Your attempt failed completely. ${generateGainButton({
                    mode: "gain",
                    type: "strife",
                    value: "1",
                    turn: "now"
                })}.`,
            }
        },
        {
            "id": "my-focused-attention-vk",
            "oncePerRound": false,
            "fortune": false,
            "enabled": false,
            "phase": "leadership",
            "dc": "control",
            "dcAdjustment": -5,
            "title": "Bonus: Focused Attention",
            "description": `You request help to focus attention on an activity. Spend ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}. You grant +2 circumstance bonus to one kingdom check, provided that leader attempts the skill check during the same Kingdom turn. The Cooperative Leadership Kingdom feat increases the efficiency of this activity.`,
            "skills": {
                "agriculture": 0,
                "arts": 0,
                "boating": 0,
                "defense": 0,
                "engineering": 0,
                "exploration": 0,
                "folklore": 0,
                "industry": 0,
                "intrigue": 0,
                "magic": 0,
                "politics": 0,
                "scholarship": 0,
                "statecraft": 0,
                "trade": 0,
                "warfare": 0,
                "wilderness": 0
            }
        },

        /*
         * Bonus (Events)
         */
        {
            "id": "my-hire-adventurers",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "custom",
            "title": "Event: Hire Adventurers",
            "description": `While the PCs can strike out themselves to deal with ongoing events, it’s often more efficient to Hire Adventurers. ${generateGainButton({
                mode: "lose",
                type: "rolled-resource-dice",
                value: "1",
                turn: "now"
            })} each time you attempt this activity.`,
            "skills": {
                "exploration": 0,
                "intrigue": 0,
            },
            "criticalSuccess": {
                "msg": `You end the continuous event.`,
            },
            "success": {
                "msg": `The continuous event doesn’t end, but the DC of the event is permanently reduced by 1.`,
            },
            "failure": {
                "msg": `You fail to end the continuous event.`,
            },
            "criticalFailure": {
                "msg": `You fail to end the continuous event. In addition, word spreads quickly through the region—you can no longer attempt to end this continuous event by Hiring Adventurers.`,
            }
        },

        /*
         * Commodities
         */
        {
            "id": "my-craft-luxuries",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Commodities: Luxuries",
            "description": `You encourage your artisans to craft luxury goods or you trade them and may even aid them in this pursuit. ${generateGainButton({
                mode: "lose",
                type: "rolled-resource-dice",
                value: "1",
                turn: "now"
            })}. Then attempt a basic check.`,
            "skills": {
                "arts": 0,
            },
            "criticalSuccess": {
                "msg": `Your artisans exceed expectations and craft extravagant goods. ${generateGainButton({
                    mode: "gain",
                    type: "luxuries",
                    value: "2",
                    turn: "now"
                })}`,
            },
            "success": {
                "msg": `Your artisans produce some delightful goods. ${generateGainButton({
                    mode: "gain",
                    type: "luxuries",
                    value: "1",
                    turn: "now"
                })}`,
            },
            "failure": {
                "msg": `Your artisans fail to produce anything noteworthy.`,
            },
            "criticalFailure": {
                "msg": `Your artisans not only fail to produce anything noteworthy, but some took advantage of the opportunity to push their own agendas  ${generateGainButton({
                    mode: "gain",
                    type: "corruption",
                    value: "1",
                    turn: "now"
                })}`,
            }
        },
        {
            "description": "Attempt a basic check to forage for wild or fish or gather excess crops from farms.",
            "dcAdjustment": 0,
            "fortune": false,
            "criticalSuccess": {
                "msg": `${generateGainButton({mode: "gain", type: "food", value: "1d4", turn: "now"})}`
            },
            "success": {
                "msg": `${generateGainButton({mode: "gain", type: "food", value: "1", turn: "now"})}`
            },
            "failure": {
                "msg": `Gain no Food commodities.`
            },
            "criticalFailure": {
                "msg": `Gain no food commodities, instead ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1",
                    turn: "now"
                })}.`
            },
            "dc": "control",
            "title": "Commodities: Food",
            "id": "my-gather-livestock",
            "skills": {
                "wilderness": 0,
                "boating": 0,
                "agriculture": 0
            },
            "phase": "leadership",
            "oncePerRound": false,
            "enabled": true
        },
        {
            "id": "my-purchase-commodities",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Commodities: Purchase",
            "description": `You can spend RP to Purchase Commodities. When you Purchase Commodities, select the Commodity you wish to purchase (Food, Lumber, Ore, or Stone). ${generateGainButton({
                mode: "lose",
                type: "rolled-resource-dice",
                value: "1",
                turn: "now"
            })}. Then attempt a basic check.`,
            "skills": {
                "trade": 0
            },
            "criticalSuccess": {
                "msg": `You immediately gain 4 Commodities of the chosen type. ${generateGainButton({
                    mode: "gain",
                    type: "food",
                    value: "4",
                    turn: "now"
                })}, ${generateGainButton({
                    mode: "gain",
                    type: "ore",
                    value: "4",
                    turn: "now"
                })},${generateGainButton({
                    mode: "gain",
                    type: "lumber",
                    value: "4",
                    turn: "now"
                })}, or ${generateGainButton({
                    mode: "gain",
                    type: "stone",
                    value: "4",
                    turn: "now"
                })}.`,
            },
            "success": {
                "msg": `You immediately gain 2 Commodities of the chosen type. ${generateGainButton({
                    mode: "gain",
                    type: "food",
                    value: "2",
                    turn: "now"
                })}, ${generateGainButton({
                    mode: "gain",
                    type: "ore",
                    value: "2",
                    turn: "now"
                })},${generateGainButton({
                    mode: "gain",
                    type: "lumber",
                    value: "2",
                    turn: "now"
                })}, or ${generateGainButton({
                    mode: "gain",
                    type: "stone",
                    value: "2",
                    turn: "now"
                })}.`,
            },
            "failure": {
                "msg": `You immediately gain 1 Commodities of the chosen type. ${generateGainButton({
                    mode: "gain",
                    type: "food",
                    value: "1",
                    turn: "now"
                })}, ${generateGainButton({
                    mode: "gain",
                    type: "ore",
                    value: "1",
                    turn: "now"
                })},${generateGainButton({
                    mode: "gain",
                    type: "lumber",
                    value: "1",
                    turn: "now"
                })}, or ${generateGainButton({
                    mode: "gain",
                    type: "stone",
                    value: "1",
                    turn: "now"
                })}.`,
            },
            "criticalFailure": {
                "msg": `Failure You gain no Commodities.`,
            }
        },

        /*
         * Fortune
         */
        {
            "id": "my-create-a-masterpiece",
            "oncePerRound": true,
            "fortune": true,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "dcAdjustment": 2,
            "title": "Fortune: Fame",
            "description": `You encourage your kingdom’s artists, scholars or cleric to bolster your kingdom’s reputation. Attempt a basic check; the result affects either Fame or Infamy (depending on the type of kingdom you’re running). Only one fortune action can be performed per Kingdom Turn. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}`,
            "skills": {
                "arts": 1,
                "scholarship": 1,
                "magic": 1,
            },
            "criticalSuccess": {
                "msg": `${generateGainButton({
                    mode: "gain",
                    type: "fame",
                    value: "1",
                    turn: "now"
                })} and ${generateGainButton({
                    mode: "gain",
                    type: "fame",
                    value: "1",
                    turn: "next"
                })}.`,
            },
            "success": {
                "msg": `${generateGainButton({mode: "gain", type: "fame", value: "1", turn: "now"})}`,
            },
            "failure": {
                "msg": `Your attempt fails.`,
            },
            "criticalFailure": {
                "msg": `Your attempt fails, it does so in a dramatic and humiliating way. ${generateGainButton({
                    mode: "lose",
                    type: "fame",
                    value: "1",
                    turn: "now"
                })}; if you have no Fame or Infamy points to lose, instead ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1d4",
                    turn: "now"
                })}`,
            }
        },

        /*
         * Resources
         */
        {
            "id": "my-capital-investment",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Resource: Capital Investment [Bank]",
            "description": `You contribute funds from your personal wealth for the good of the kingdom, including coinage, gems, jewelry, weapons and armor salvaged from enemies, magical or alchemical items, and so on. Your contribution generates economic activity in the form of RP that can be used during your current Kingdom turn or on the next Kingdom turn (your choice).You can use Capital Investment to repay funds from Tap Treasury (page 528). In this case, no roll is needed and you simply deduct the appropriate amount of funds from your personal wealth to pay back that which was borrowed. When you use Capital Investment to generate RP, the amount of gp required to make an investment is set by your kingdom’s level. Investments below this amount cause your attempt at Capital Investment to suffer an automatic critical failure, while investments above this amount are lost. The investment required is equal to the value listed on Table 10–9: Party Treasure by Level @UUID[${treasureJournalPage}}]{Treasure}; use the value for your kingdom’s level under the “Currency per Additional PC” as the required investment value. This is a basic check.`,
            "requirement": "You must be within the influence of a settlement that contains at least one Bank.",
            "skills": {
                "trade": 0
            },
            "criticalSuccess": {
                "msg": `Success Your kingdom reaps the benefits of your investment. ${generateGainButton({
                    mode: "gain",
                    value: "4",
                    turn: "now",
                    type: "rolled-resource-dice"
                })}`,
            },
            "success": {
                "msg": `Your investment helps the economy. ${generateGainButton({
                    mode: "gain",
                    value: "2",
                    turn: "now",
                    type: "rolled-resource-dice"
                })}`,
            },
            "failure": {
                "msg": `Your investment ends up being used to shore up shortfalls elsewhere. ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "resource-points"
                })}`,
            },
            "criticalFailure": {
                "msg": `Your investment is embezzled, lost, or otherwise misappropriated.`,
            }
        },
        {
            "description": "There are five different categories of Commodities: Food, Lumber, Luxuries, Ore, and Stone. When you Trade Commodities, select one Commodity that your kingdom currently stockpiles and reduce that Commodity's stockpile by up to 4. Then attempt a basic check.",
            "dcAdjustment": 0,
            "fortune": false,
            "criticalSuccess": {
                "msg": `${generateGainButton({
                    mode: "gain",
                    type: "rolled-resource-dice",
                    value: "2",
                    turn: "now"
                })}.`
            },
            "success": {
                "msg": `${generateGainButton({
                    mode: "gain",
                    type: "rolled-resource-dice",
                    value: "1",
                    turn: "now"
                })}.`
            },
            "failure": {
                "msg": `You gain no bonus Resource Dice.`
            },
            "criticalFailure": {
                "msg": `You gain no bonus Resource Dice.`
            },
            "dc": "control",
            "title": "Resource: Sell Commodities",
            "id": "my-trade-commodities",
            "skills": {
                "industry": 0
            },
            "phase": "leadership",
            "oncePerRound": false,
            "enabled": true
        },
        {
            "id": "my-manage-trade-agreements",
            "oncePerRound": true,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Resource: Manage Trade Agreements",
            "description": `You send agents out to attend to established trade agreements. ${generateGainButton({
                mode: "lose",
                value: "4",
                type: "resource-points",
                turn: "now"
            })}. Attempt a basic check. If you Managed Trade Agreements on the previous turn, increase this DC by 5.`,
            "skills": {
                "trade": 0
            },
            "criticalSuccess": {
                "msg": `${generateGainButton({
                    mode: "gain",
                    value: "2",
                    type: "resource-dice",
                    turn: "next"
                })}, and <b>1 Commodity of your choice</b>(no Luxuries).`,
            },
            "success": {
                "msg": `${generateGainButton({
                    mode: "gain",
                    value: "2",
                    type: "resource-dice",
                    turn: "next"
                })}.`,
            },
            "failure": {
                "msg": `${generateGainButton({
                    mode: "lose",
                    value: "2",
                    type: "resource-points",
                    turn: "next"
                })}.`,
            },
            "criticalFailure":  {
                "msg": `${generateGainButton({
                    mode: "lose",
                    value: "4",
                    type: "resource-points",
                    turn: "next"
                })}.`,
            }
        },

        /*
         * Special Activities
         */
        {
            "id": "my-establish-trade-agreement",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "custom",
            "title": "Special (Kingdom): Establish Trade Agreement",
            "description": "You send a band of merchants out to establish a trade agreement between your kingdom and a group with whom you’ve established diplomatic relations. If a navigable river connects your kingdom with the other group’s territory, you can attempt a Boating check to Establish the Trade Agreement. If your kingdom’s proficiency rank in Magic is Master or higher, you can attempt a Magic check. Otherwise, attempt a Trade check.The check’s DC is either the group’s Negotiation DC (see sidebar) or your kingdom’s Control DC, whichever is higher.",
            "requirement": "You have diplomatic relations with the group you wish to establish an agreement with.",
            "skills": {
                "boating": 0,
                "trade": 0,
                "magic": 3
            },
            "criticalSuccess": {
                "msg": `You successfully establish a trade agreement with your target, and your merchants return with gifts! ${generateGainButton({
                    mode: "gain",
                    type: "rolled-resource-dice",
                    value: "2",
                    turn: "now"
                })}`,
            },
            "success": {
                "msg": `You successfully establish a trade agreement.`,
            },
            "failure": {
                "msg": `Your traders reach their destination but need to sweeten the deal to secure the trade agreement. ${generateGainButton({
                    mode: "lose",
                    type: "rolled-resource-dice",
                    value: "2",
                    turn: "now"
                })} If you do so, you successfully establish a trade agreement, otherwise the attempt fails.`,
            },
            "criticalFailure": {
                "msg": `Your trade agreement is a total loss and your traders do not return. ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1",
                    turn: "now"
                })}, and until the end of the next Kingdom turn, take a –1 circumstance penalty to all Economy-related checks. ${generateEffectButton({
                    modifiers: [{
                        turns: 2,
                        applyIf: [{in: ["@ability", ["economy"]]}],
                        value: -1
                    }], name: "Establish Trade Agreement: Critical Failure"
                })}`,
            }
        },
        {
            "id": "my-pledge-of-fealty",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Special (Kingdom): Pledge of Fealty",
            "description": "When your representatives encounter freeholders, refugees, independent groups, or other bands of individuals gathered in the wilderness who aren’t already part of a nation, you can offer them a place in your kingdom, granting them the benefits of protection, security, and prosperity in exchange for their fealty. The benefits granted to your kingdom can vary wildly, but often manifest as one-time boons to your commodities or unique bonuses against certain types of events. The adventure text in this campaign offers numerous examples of groups who could accept a Pledge of Fealty. You can attempt this skill check with Intrigue, Statecraft, or Warfare; however, certain groups will respond better (or worse) to specific skills. The DC is the group’s Negotiation DC.",
            "skills": {
                "intrigue": 1,
                "statecraft": 1,
                "warfare": 1
            },
            "criticalSuccess": {
                "msg": `The group becomes part of your kingdom, granting the specific boon or advantage listed in that group’s entry. If you haven’t already claimed the hex in which the group dwells, you immediately do so, gain 10XP and increasing your kingdom's Size by 1. If the hex doesn’t share a border with your kingdom, it becomes a secondary territory and checks involving this location take a Control penalty.`,
            },
            "success": {
                "msg": `The group becomes part of your kingdom, granting the specific boon or advantage listed in that group’s entry. If the hex doesn’t share a border with your kingdom, it becomes a secondary territory and checks involving this location take a Control penalty. ${generateGainButton({
                    mode: "lose",
                    type: "rolled-resource-dice",
                    value: "1",
                    turn: "now"
                })} to the result to integrate the group into your kingdom.`,
            },
            "failure": {
                "msg": `The group refuses to pledge to you at this time. You can attempt to get them to Pledge Fealty next turn. ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1",
                    turn: "now"
                })}`,
            },
            "criticalFailure": {
                "msg": `The group refuses to pledge to you—furthermore, it will never Pledge Fealty to your kingdom, barring significant in-play changes or actions by the PCs (subject to the GM’s approval). The group’s potentially violent rebuff of your offer ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "2",
                    turn: "now"
                })} and <b>increases a Ruin of your choice by 1.</b>`,
            }
        },
        {
            "id": "my-recruit-army",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "custom",
            "title": "Special (Kingdom): Recruit Army",
            "description": "Either you recruit an army from your kingdom’s citizens, or you secure the allegiance of a specialized army you encountered. If you’re recruiting an army from your kingdom’s citizens, choose one of the basic armies listed at the start of page 570 and attempt a Warfare check against the army’s Recruitment DC. If you’re securing a specialized army, you must attempt a Statecraft check against the Recruitment DC;",
            "skills": {
                "warfare": 0,
                "statecraft": 0
            },
            "criticalSuccess": {
                "msg": `You recruit the army; it becomes efficient.`,
            },
            "success": {
                "msg": `You recruit the army.`,
            },
            "failure": {
                "msg": `You fail to recruit the army.`,
            },
            "criticalFailure": {
                "msg": `Many of the individuals in the army you attempted to recruit took offense at the attempt. ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1",
                    turn: "now"
                })}, and you cannot attempt to recruit an army again until the next Kingdom turn.`,
            }
        },
        {
            "id": "my-relocate-capital",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "dcAdjustment": 5,
            "title": "Special (Kingdom): Relocate Capital",
            "description": "One of your settlements that is not your current capital must contain a Castle, Palace, or Town Hall. All leaders must spend all of their leadership activities during the Activity phase of a Kingdom turn on this activity. The kingdom leaders announce that they are uprooting the seat of government from its current home and reestablishing it in another settlement. Attempt a check with a DC equal to the kingdom’s Control DC + 5. You cannot Relocate your Capital again for at least 3 Kingdom turns.",
            "skills": {
                "industry": 1
            },
            "criticalSuccess": {
                "msg": `The move goes off splendidly, with people excited about the new capital and celebrating the leadership’s wisdom.`,
            },
            "success": {
                "msg": `The move goes smoothly and with minimal disruption, but some folks are upset or homesick. ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1",
                    turn: "now"
                })}`,
            },
            "failure": {
                "msg": `The move causes unhappiness. ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1",
                    turn: "now"
                })} and <b>increase two Ruins of your choice by 1.</b>`,
            },
            "criticalFailure": {
                "msg": `The people reject the idea of the new capital and demand you move it back. The move is unsuccessful, and your capital remains unchanged. ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1d4",
                    turn: "now"
                })}. <b>Increase three Ruins of your choice by 1 and the fourth Ruin by 3.</b>`,
            }
        },
        {
            "id": "my-send-diplomatic-envoy",
            "oncePerRound": false,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "custom",
            "title": "Special (Kingdom): Send Diplomatic Envoy",
            "description": "You send emissaries to another group to foster positive relations and communication. The DC of this check is the group’s Negotiation DC (see the sidebar on page 519). Attempts to Send a Diplomatic Envoy to a nation with which your kingdom is at war take a –4 circumstance penalty to the check and have the result worsened one degree. At the GM’s option, some wars might be so heated that this activity has no chance of success.",
            "skills": {
                "statecraft": 1
            },
            "modifiers": [{
                "enabled": false,
                "name": "At War with Group",
                "value": -4,
                "type": "circumstance",
                "buttonLabel": "At War with Group",
                "downgradeResults": [{
                    "downgrade": "criticalSuccess"
                }, {
                    "downgrade": "success"
                }, {
                    "downgrade": "failure"
                }]
            }],
            "criticalSuccess": {
                "msg": `Your envoys are received quite warmly and make a good first impression. You establish diplomatic relations with the group (see page 534 for more information) and gain a +2 circumstance bonus to all checks made with that group until the next Kingdom turn.`,
            },
            "success": {
                "msg": `You establish diplomatic relations.`,
            },
            "failure": {
                "msg": `Your envoys are received, but the target organization isn’t ready to engage in diplomatic relations. If you attempt to Send a Diplomatic Envoy to the group next Kingdom turn, you gain a +2 circumstance bonus to that check.`,
            },
            "criticalFailure": {
                "msg": `Disaster! Your envoy fails to reach their destination, is turned back at the border, or is taken prisoner or executed, at the GM’s discretion. The repercussions on your kingdom’s morale and reputation are significant. Choose one of the following results: ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1d4",
                    turn: "now"
                })}, add <b>1 to a Ruin of your choice</b>, or ${generateGainButton({
                    mode: "lose",
                    type: "rolled-resource-dice",
                    value: "2",
                    turn: "now"
                })}. In any event, you cannot attempt to Send a Diplomatic Envoy to this same target for the next 3 Kingdom Turns.`,
            }
        },
        {
            "id": "my-tap-treasury",
            "oncePerRound": true,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Special (Kingdom): Tap Treasury",
            "description": "You tap into the cash reserves of your kingdom for the PCs’ personal use or to provide emergency funding for an event. This is a basic check, but after you succeed or critically succeed at this activity, all future attempts to Tap Treasury have their results worsened two degrees. This penalty persists until funds equal to those taken from the treasury are repaid via Capital Investment",
            "skills": {
                "statecraft": 0
            },
            "criticalSuccess": {
                "msg": `You withdraw funds equal to the Currency per Additional PC column on Table 10–9: Party Treasure By Level @UUID[${treasureJournalPage}]{Treasure}, or you successfully fund the unexpected event that required you to Tap your Treasury.`,
            },
            "success": {
                "msg": `You withdraw funds equal to the Currency per Additional PC column on Table 10–9: Party Treasure By Level @UUID[${treasureJournalPage}]{Treasure}, or you successfully fund the unexpected event that required you to Tap your Treasury. In addition, you overdraw your treasury in the attempt. You take a –1 circumstance penalty to all Economy-based checks until the end of your next Kingdom turn. ${generateEffectButton({
                    modifiers: [{
                        turns: 2,
                        applyIf: [{in: ["@ability", ["economy"]]}],
                        value: -1
                    }], name: "Tap Treasury: Success"
                })}`,
            },
            "failure": {
                "msg": `You fail to secure the funds you need, and rumors about the kingdom’s potential shortfall of cash cause you to take a –1 circumstance penalty to all Loyalty- and Economy-based checks until the end of your next Kingdom turn. ${generateEffectButton({
                    modifiers: [{
                        turns: 2,
                        applyIf: [{in: ["@ability", ["economy"]]}],
                        value: -1
                    }, {turns: 2, applyIf: [{in: ["@ability", ["loyalty"]]}], value: -1}], name: "Tap Treasury: Failure"
                })}`,
            },
            "criticalFailure": {
                "msg": `You fail to secure the funds you need, and rumors about the kingdom’s potential shortfall of cash cause you to take a –1 circumstance penalty to all Loyalty- and Economy-based checks until the end of your next Kingdom turn. ${generateEffectButton({
                    modifiers: [{
                        turns: 2,
                        applyIf: [{in: ['@ability', ["economy"]]}],
                        value: -1
                    }, {turns: 2, applyIf: [{in: ['@ability', ["loyalty"]]}], value: -1}],
                    name: "Tap Treasury: Critical Failure"
                })} In addition, rumors spiral out of control. ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    type: "unrest",
                    turn: "now"
                })} and add <b>1 to a Ruin of your choice</b>.`,
            }
        },

        /*
         * Unrest
         */
        {
            "id": "my-quell-unrest",
            "oncePerRound": true,
            "fortune": false,
            "enabled": true,
            "phase": "leadership",
            "dc": "control",
            "title": "Repair Unrest",
            "description": "You send your agents among the citizenry with the charge of suppressing dissent and calming unrest. You can attempt a basic Defense, Arts, Folklore, Intrigue, Magic, Politics, or Warfare check to Quell Unrest, but you can never use the same skill for this activity in consecutive Kingdom turns. This activity cannot be attempted more than once per Kingdom turn.",
            "skills": {
                "arts": 0,
                "folklore": 0,
                "intrigue": 0,
                "magic": 0,
                "politics": 0,
                "warfare": 0,
                "defense": 0
            },
            "criticalSuccess": {
                "msg": `${generateGainButton({mode: "lose", type: "unrest", value: "1d4", turn: "now"})}`,
            },
            "success": {
                "msg": `${generateGainButton({mode: "lose", type: "unrest", value: "1", turn: "now"})}`,
            },
            "failure": {
                "msg": `You fail to reduce Unrest.`,
            },
            "criticalFailure": {
                "msg": `You not only fail to reduce Unrest, but actually incite further anger among the citizenry. Choose one of the following: ${generateGainButton({
                    mode: "gain",
                    type: "unrest",
                    value: "1d4",
                    turn: "now"
                })} or <b>increase two Ruins of your choice by 1.</b>`,
            }
        },
        /*
         * Regional
         */
        {
            "description": `You send a team to spend time surveying and exploring a specific hex, getting the lay of the land and looking for unusual features and specific sites. ${generateGainButton({
                mode: "lose",
                type: "resource-points",
                value: "1",
                turn: "now"
            })} and then attempt a Basic check.`,
            "dcAdjustment": 0,
            "fortune": false,
            "criticalSuccess": {
                "msg": `Your team successfully explores the hex and it is now Reconnoitered for the purpose of Claim Hex. Your team automatically finds one Special or Hidden feature if the hex contains one. If the hex contains multiple Special or Hidden Features the GM chooses one. If the hex contains an Encounter or Hazard, the team avoids it and reports back useful and detailed information on it.`
            },
            "success": {
                "msg": `Your team successfully explores the hex and it is now Reconnoitered for the purpose of Claim Hex. If the hex contains a Special feature your team may find it if your GM wishes. If the hex contains an Encounter or Hazard, the team avoids it and reports basic information on it.`
            },
            "failure": {
                "msg": `Your team fails to explore the hex sufficiently. If the hex contains an Encounter or Hazard, the team escapes it and reports basic information on it.`
            },
            "criticalFailure": {
                "msg": `Your team fails to explore the hex sufficiently and a number of the team are lost, causing you to take a -1 circumstance penalty to Loyalty-based checks until the end of your next Kingdom turn. ${generateEffectButton({
                    modifiers: [{turns: 1, applyIf: [{in: ['@ability', ['loyalty']]}], value: -1}],
                    name: "Reconnoiter Hex: Critical Failure"
                })}. If the hex contains an Encounter or Hazard, the team members were lost to it and the survivors can report back basic information on it.`
            },
            "dc": "control",
            "title": "Reconnoiter Hex",
            "id": "my-reconnoiter-hex",
            "skills": {
                "wilderness": 0
            },
            "phase": "region",
            "oncePerRound": false,
            "enabled": true
        },

        /*
         * Players Benefit
         */
        {
            "id": "my-get-discount",
            "title": "Special (Players): Discount [Market Place]",
            "dc": "control",
            "skills": {
                "industry": 0,
                "trade": 0,
                "intrigue": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a market place",
            "description": `You try to get a discount on your next trade. Attempt a check with highest level-based DC of all items involved.`,
            "criticalSuccess": {
                "msg": `You get a major discount until the start of the next kingdom turn. You sell items at 70% of their base price and buy them at 80%.`,
            },
            "success": {
                "msg": `You get a minor discount until the start of the next kingdom turn. You sell items at 60% of their base price and buy them at 90%.`,
            },
            "failure": {
                "msg": `You fail to get a discount.`,
            },
            "criticalFailure": {
                "msg": `You fail to get a discount. Moreover, rumors spread that you misuse your power ${generateGainButton({
                    mode: "gain",
                    value: "1d6",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-learn-from-others",
            "title": "Special (Players): Learn from other Adventurers [Tavern]",
            "dc": "control",
            "skills": {
                "agriculture": 0,
                "arts": 0,
                "boating": 0,
                "defense": 0,
                "engineering": 0,
                "exploration": 0,
                "folklore": 0,
                "industry": 0,
                "intrigue": 0,
                "magic": 0,
                "politics": 0,
                "scholarship": 0,
                "statecraft": 0,
                "trade": 0,
                "warfare": 0,
                "wilderness": 0
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a tavern",
            "description": `You listen to stories of other adventurers and learn from them. Choose a kingdom skill and a character skill that matches thematically. Attempt a basic check.`,
            "criticalSuccess": {
                "msg": `You get a +2 status bonus on the chosen character skill. The bonus lasts for 1 month for popular tavern, 2 months for luxury tavern and 3 month for world-class tavern.`,
            },
            "success": {
                "msg": `You get a +1 status bonus on the chosen character skill. The bonus lasts for 1 month for popular tavern, 2 months for luxury tavern and 3 month for world-class tavern`,
            },
            "failure": {
                "msg": `You do not get any bonus.`,
            },
            "criticalFailure": {
                "msg": `You misunderstood the other adventurers. You get a -1 penalty on the chosen skill for two months.`,
            }
        },
        {
            "id": "my-produce-alchemy",
            "title": "Special (Players): Alchemical Items [Alchemical Laboratory]",
            "dc": "control",
            "skills": {
                "engineering": 0,
                "industry": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains an alchemical laboratory.",
            "description": `You use kingdom resources to produce items. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC.`,
            "criticalSuccess": {
                "msg": `You get 2 items of the requested type.`,
            },
            "success": {
                "msg": `You get 1 item of the requested type.`,
            },
            "failure": {
                "msg": `You get 1 item of the requested type. Rumors spread that you use kingdom resources for your own benefits, ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })}`,
            },
            "criticalFailure": {
                "msg": `You get no item of the requested type. The money is lost. Using kingdom resources for your own benefits is a public scandal, ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-produce-snares",
            "title": "Special (Players): Snares [Barracks]",
            "dc": "control",
            "skills": {
                "defense": 0,
                "warfare": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a snares & traps.",
            "description": `You use kingdom resources to produce items. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC.`,
            "criticalSuccess": {
                "msg": `You get 2 items of the requested type.`,
            },
            "success": {
                "msg": `You get 1 item of the requested type.`,
            },
            "failure": {
                "msg": `You get 1 item of the requested type. Rumors spread that you use kingdom resources for your own benefits, ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })}`,
            },
            "criticalFailure": {
                "msg": `You get no item of the requested type. The money is lost. Using kingdom resources for your own benefits is a public scandal, ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-produce-arcane-scrolls",
            "title": "Special (Players): Arcane & Occult Scrolls [Arcanist Tower]",
            "dc": "control",
            "skills": {
                "magic": 0,
                "scholarship": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains an arcanist tower.",
            "description": `You use kingdom resources to produce items. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC.`,
            "criticalSuccess": {
                "msg": `You get 2 items of the requested type.`,
            },
            "success": {
                "msg": `You get 1 item of the requested type.`,
            },
            "failure": {
                "msg": `You get 1 item of the requested type. Rumors spread that you use kingdom resources for your own benefits, ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })}`,
            },
            "criticalFailure": {
                "msg": `You get no item of the requested type. The money is lost. Using kingdom resources for your own benefits is a public scandal, ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-produce-divine-scrolls",
            "title": "Special (Players): Divine Scrolls [Shrine]",
            "dc": "control",
            "skills": {
                "folklore": 0,
                "scholarship": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a shrine.",
            "description": `You use kingdom resources to produce items. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC.`,
            "criticalSuccess": {
                "msg": `You get 2 items of the requested type.`,
            },
            "success": {
                "msg": `You get 1 item of the requested type.`,
            },
            "failure": {
                "msg": `You get 1 item of the requested type. Rumors spread that you use kingdom resources for your own benefits, ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })}`,
            },
            "criticalFailure": {
                "msg": `You get no item of the requested type. The money is lost. Using kingdom resources for your own benefits is a public scandal, ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-produce-talismans",
            "title": "Special (Players): Talismans and Primal Scrolls [Sacred Grove]",
            "dc": "control",
            "skills": {
                "exploration": 0,
                "wilderness": 0
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a sacred grovey.",
            "description": `You use kingdom resources to produce items. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC.`,
            "criticalSuccess": {
                "msg": `You get 2 items of the requested type.`,
            },
            "success": {
                "msg": `You get 1 item of the requested type.`,
            },
            "failure": {
                "msg": `You get 1 item of the requested type. Rumors spread that you use kingdom resources for your own benefits, ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })}`,
            },
            "criticalFailure": {
                "msg": `You get no item of the requested type. The money is lost. Using kingdom resources for your own benefits is a public scandal, ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-academical-research",
            "title": "Special (Players): Research Recipes & Spells [Library]",
            "dc": "control",
            "skills": {
                "magic": 0,
                "scholarship": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a library or academy.",
            "description": `You invest into academical research to unlock a specific recipe or item. You can get access to uncomment (library) or rare (academy). If the items is researchable is determined by GM. ${generateGainButton({
                mode: "lose",
                value: "2",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC. The total amount of research points needed is determined by GM. When research is completed you only get access to the items; You still need to buy or acquire the item.`,
            "criticalSuccess": {
                "msg": `You generate 2 research points.`,
            },
            "success": {
                "msg": `You generate 1 research points.`,
            },
            "failure": {
                "msg": `Nothing happens.`,
            },
            "criticalFailure": {
                "msg": `You loose 1 research points.`,
            }
        },
        {
            "id": "my-graft-research",
            "title": "Special (Players): Research Grafts [Herbalist]",
            "dc": "control",
            "skills": {
                "engineering": 0,
                "scholarship": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a herbalist or hospital.",
            "description": `You invest into medical research to unlock graft item. You can get access to graft up to level 5 (herbalist) or higher (hospital). If the items is researchable is determined by GM. ${generateGainButton({
                mode: "lose",
                value: "2",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC to generate research points. The total amount of research points needed is determined by GM. When research is completed you only get access to the items; You still need to buy or acquire the item.`,
            "criticalSuccess": {
                "msg": `You generate 2 research points.`,
            },
            "success": {
                "msg": `You generate 1 research points.`,
            },
            "failure": {
                "msg": `Nothing happens.`,
            },
            "criticalFailure": {
                "msg": `You loose 1 research points.`,
            }
        },
        {
            "id": "my-tattoo-research",
            "title": "Special (Players): Research Tattoos [Specialized Artisan]",
            "dc": "control",
            "skills": {
                "arts": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a specialized artisan",
            "description": `You invest into tattoo research to unlock magical tattoos. You can get access to graft up to level 5 (herbalist) or higher (hospital). If the items is researchable is determined by GM. ${generateGainButton({
                mode: "lose",
                value: "2",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check against the item DC to generate research points. The total amount of research points needed is determined by GM. When research is completed you only get access to the items; You still need to buy or acquire the item.`,
            "criticalSuccess": {
                "msg": `You generate 2 research points.`,
            },
            "success": {
                "msg": `You generate 1 research points.`,
            },
            "failure": {
                "msg": `Nothing happens.`,
            },
            "criticalFailure": {
                "msg": `You loose 1 research points.`,
            }
        },
        {
            "id": "my-divine-donations",
            "title": "Special (Players): Divine Donations [Shrine]",
            "dc": "control",
            "skills": {
                "agriculture": 0,
                "arts": 0,
                "boating": 0,
                "defense": 0,
                "engineering": 0,
                "exploration": 0,
                "folklore": 0,
                "industry": 0,
                "intrigue": 0,
                "magic": 0,
                "politics": 0,
                "scholarship": 0,
                "statecraft": 0,
                "trade": 0,
                "warfare": 0,
                "wilderness": 0
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a shrine of a specific deity.",
            "description": `You make a donation for a deity that has a shrine in your settlement. Potentially this deity will grant you a minor (shrine), moderate (temple) or major boon (cathedral). ${generateGainButton({
                mode: "lose",
                value: "2",
                turn: "now",
                type: "rolled-resource-dice"
            })}, then attempt a basic check with a skill that matches the deities domains to generate research points. The DC is equal to the control DC. The total amount of research points needed is determined by GM. Following the edicts and anathema of the deity might influence research points as well.`,
            "criticalSuccess": {
                "msg": `You generate 2 research points.`,
            },
            "success": {
                "msg": `You generate 1 research points.`,
            },
            "failure": {
                "msg": `Nothing happens.`,
            },
            "criticalFailure": {
                "msg": `You loose 1 research points.`,
            }
        },
        {
            "id": "my-leaders-feast",
            "title": "Special (Players): Leaders Feast (HP) [Festival Hall]",
            "dc": "control",
            "skills": {
                "politics": 0,
                "statecraft": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a festival hall.",
            "description": `You and other leaders of your kingdom organize a feast for closed society. ${generateGainButton({
                mode: "lose",
                value: "1",
                turn: "now",
                type: "rolled-resource-dice"
            })}. You increase your maximum hit points up to half your level (rounded down), but at most 4 for a Festival Hall, at most 7 for a theater, and at most 10 for an opera house. This bonus doesn't stack.`,
            "criticalSuccess": {
                "msg": `You hp is increased by twice the amount for the next exploration phase`,
            },
            "success": {
                "msg": `You hp is increased for the next exploration phase.`,
            },
            "failure": {
                "msg": `You hp is increased for the next exploration phase, but inhabitants are disappointed for various reasons ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })}`,
            },
            "criticalFailure": {
                "msg": `You do not get any bonus hp and the feast is a public scandal. ${generateGainButton({
                    mode: "gain",
                    value: "1d4",
                    turn: "now",
                    type: "unrest"
                })}`,
            }
        },
        {
            "id": "my-public-feast",
            "title": "Special (Players): Public Feast (Saving Throw) [Park]",
            "dc": "control",
            "skills": {
                "folklore": 0,
                "agriculture": 0,
            },
            "phase": "leadership",
            "oncePerRound": true,
            "enabled": true,
            "requirement": "You must be within the influence of a settlement that contains a park.",
            "description": `You organize a feast for all inhabitants. ${generateGainButton({
                mode: "lose",
                value: "4",
                turn: "now",
                type: "rolled-resource-dice"
            })}. If you own a menagerie the costs are reduced to ${generateGainButton({
                mode: "lose",
                value: "3",
                turn: "now",
                type: "rolled-resource-dice"
            })}. Depending on the results inhabitants cheers and boost your confidence.`,
            "criticalSuccess": {
                "msg": `You get a +1 status bonus to one saving throw for all party members for your next exploration phase. You can only increase one saving throw at a time. The feast is outstanding ${generateGainButton({
                    mode: "lose",
                    value: "1",
                    turn: "now",
                    type: "unrest"
                })} and you can even get some of your investment back ${generateGainButton({
                    mode: "gain",
                    value: "3",
                    turn: "now",
                    type: "rolled-resource-dice"
                })}.`,
            },
            "success": {
                "msg": `You get a +1 status bonus to one saving throw for all party members for your next exploration phase. You can only increase one saving throw at a time. You get some of your investment back ${generateGainButton({
                    mode: "gain",
                    value: "2",
                    turn: "now",
                    type: "rolled-resource-dice"
                })}.`,
            },
            "failure": {
                "msg": `You get a +1 status bonus to one saving throw for all party members for your next exploration phase. You can only increase one saving throw at a time. You get some of your investment back ${generateGainButton({
                    mode: "gain",
                    value: "1",
                    turn: "now",
                    type: "rolled-resource-dice"
                })}.`,
            },
            "criticalFailure": {
                "msg": `You neither get a status bonus to saving throws nor do get any investment back.`,
            }
        },
    ]

    createActivities();
    const createdMacros = await Macro.create(Object.keys(macros).map(key => ({
        folder: createdFolder.id,
        type: 'script',
        name: key,
        flags: {[scope]: {[keyIsEffectMacro]: true}},
        command: macros[key]
    })));

    createdMacros.forEach(macro => {
        registeredMacros[macro.name] = macro;
    })

    registerPhase = false;

    const activities = createActivities();

    // find kingdom sheet
    const sheet = KingmakerTools.getKingdom();
    const kingdom = sheet.flags["pf2e-kingmaker-tools"]["kingdom-sheet"];

    const activityBlacklist: BlacklistedActivity[] =
        [
            "capital-investment",
            "celebrate-holiday",
            "celebrate-holiday-vk",
            "clandestine-business",
            "collect-taxes",
            "craft-luxuries",
            "create-a-masterpiece",
            "creative-solution",
            "decadent-feasts",
            "deliberate-planning",
            "establish-trade-agreement",
            "evangelize-the-end",
            "false-victory",
            "focused-attention",
            "focused-attention-vk",
            "gather-livestock",
            "go-fishing",
            "harvest-crops",
            "harvest-lily-pollen",
            "hire-adventurers",
            "improve-lifestyle",
            "infiltration",
            "manage-trade-agreements",
            "pledge-of-fealty",
            "preventative-measures",
            "process-hidden-fees",
            "prognostication",
            "provide-care",
            "purchase-commodities",
            "quell-unrest",
            "read-all-about-it",
            "reconnoiter-hex",
            "reconnoiter-hex-vk",
            "recruit-army",
            "recruit-monsters",
            "relocate-capital",
            "repair-the-flooded-mine",
            "request-foreign-aid",
            "request-foreign-aid-vk",
            "rest-and-relax",
            "retrain-vk",
            "send-diplomatic-envoy",
            "show-of-force",
            "spread-the-legend",
            "supernatural-solution",
            "supplementary-hunting",
            "take-charge-vk",
            "tap-treasury",
            "trade-commodities",
            "warfare-exercises",
            "my-prognostication",
            "my-go-fishing",
            "my-harvest-crops",
            "my-clandestine-business",
            "my-take-charge-vk",
            "my-provide-care",
            "my-infiltration",
            "my-rest-and-relax",
            "my-supernatural-solution",
            "my-creative-solution"
        ];
    const existing = kingdom.homebrewActivities;
    const keepActivities = existing.filter(ext => activities.filter(act => ext.id === act.id).length === 0);
    const keepBlacklist = kingdom.activityBlacklist.filter(ext => !activityBlacklist.includes(ext))
    await sheet.update({
        flags: {
            "pf2e-kingmaker-tools": {
                "kingdom-sheet": {
                    homebrewActivities: [...keepActivities, ...activities],
                    activityBlacklist: [...activityBlacklist, ...keepBlacklist]
                }
            }
        }
    });
}
registerActivitiesMacro().then(() => ui.notifications.info("Activities Registered."));