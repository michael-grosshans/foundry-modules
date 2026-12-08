const damageMacro = () => {
    const values = [
        {value: "piercing", label: "Piercing"},
        {value: "bludgeoning", label: "Bludgeoning"},
        {value: "slashing", label: "Slashing"},
        {value: "acid", label: "Acid"},
        {value: "bleed", label: "Bleed"},
        {value: "cold", label: "Cold"},
        {value: "electricity", label: "Electricity"},
        {value: "fire", label: "Fire"},
        {value: "force", label: "Force"},
        {value: "mental", label: "Mental"},
        {value: "poison", label: "Poison"},
        {value: "precision", label: "Precision"},
        {value: "sonic", label: "Sonic"},
        {value: "spirit", label: "Spirit"},
        {value: "vitality", label: "Vitality"},
        {value: "void", label: "Void"},
    ];

    const DamageRoll = CONFIG.Dice.rolls.find((r) => r.name === "DamageRoll");
    const actors = canvas.tokens.controlled.map(t => t.actor);
    new foundry.applications.api.DialogV2({
        window: {title: "Choose an option"},
        content: `
        <div style = "display: flex;flex-direction: column;flex-wrap: wrap;justify-content: space-around;" >
            <div style = "display: flex;flex-direction: row;flex-wrap: wrap;justify-content: space-around; margin-bottom: 0.5em; margin-top: 0.5em" >
        ${
            values.map(v => `
                <div style = "display: flex;flex-direction: column; flex-basis:22% ;flex-wrap: wrap;justify-content: space-around;" >
                    <label for = "${v.value}" > ${v.label} </label>
                    <input name="${v.value}" id="${v.value}" type="number" value="0"/>
            </div>`
        ).join('\n')}
            </div>
            <div style="display: flex;flex-direction: row;flex-wrap: wrap;justify-content: space-around; margin-bottom: 0.5em; margin-top: 0.5em">
                <div>
                    <label for="direct">Direkt Anwenden</label>  
                    <input name="direct" id="direct" type="checkbox"/> 
                </div>
                <div>
                    ${actors.map(a => `<p>${a.name} (${a.hitPoints.value}/${a.hitPoints.max})</p>`).join('\n')}
                </div>  
            </div>    
        </div>
`,
        buttons: [
            {action: "cancel", label: "Cancel"},
            {
                action: "roll", label: "Roll", default: true,
                callback: (event, button, _) => ({
                    apply: button.form.elements['direct'].checked,
                    rolls: values.map(v => ({
                        value: button.form.elements[`${v.value}`].value, type: v.value
                    }))
                }),
            }
        ],
        submit: async result => {
            if (result === "cancel") return;

            const formula = result.rolls
                .filter(r => r.value && parseInt(r.value) > 0)
                .map(r => `${r.value}[${r.type}]`)
                .join(',');
            if (!result.apply) {
                await new DamageRoll(formula).toMessage();
                return;
            }

            const evaluated = await new DamageRoll(formula).evaluate();
            for (let token of canvas.tokens.controlled) {
                await token.actor.applyDamage({damage: evaluated, token});
            }
            return;
        },
    }).render({force: true});
};
damageMacro();
