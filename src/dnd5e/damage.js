const values = `
<option  value="acid">Acid</option> 
<option  value="bludgeoning">Bludgeoning</option> 
<option  value="cold">Cold</option> 
<option  value="fire">Fire</option> 
<option  value="force">Force</option> 
<option  value="lightning">Lightning</option> 
<option  value="necrotic">Necrotic</option> 
<option  value="piercing">Piercing</option> 
<option  value="poison">Poison</option> 
<option  value="psychic">Psychic</option> 
<option  value="radiant">Radiant</option> 
<option  value="slashing">Slashing</option> 
<option  value="thunder">Thunder</option> 
`

const _ = CONFIG.Dice.rolls.find((r) => r.name === "DamageRoll");

const indices = [...Array(4).keys()];
new foundry.applications.api.DialogV2({
    window: {title: "Choose an option"},
    content: `
<div style="display: flex;flex-direction: column;flex-wrap: wrap;justify-content: space-around;">
    ${indices.map(i => `
<div style="display: flex;flex-direction: row;flex-wrap: wrap;justify-content: space-around; margin-bottom: 0.5em; margin-top: 0.5em">
    <div style="display: flex;flex-direction: column;flex-wrap: wrap;justify-content: space-around;">
        <label for="damage${i}">Damage</label>
        <input name="damage${i}" id="damage${i}" type="number" value="0"/>        
    </div>
    <div>
        <label for="type${i}">Type</label>
        <select name="type${i}" id="type${i}">
        ${values}
        </select>
    </div>
</div>
`
    ).join('\n')}
</div>
`,
    buttons: [
        {action: "cancel", label: "Cancel"},
        {
            action: "roll", label: "Roll", default: true,
            callback: (event, button, _) => ({
                rolls: indices.map(i => ({
                    value: button.form.elements[`damage${i}`].value, type: button.form.elements[`type${i}`].value
                }))
            }),
        }
    ],
    submit: async result => {
        if (result === "cancel") return;
        for (let roll of result.rolls) {
            console.log(`${roll.value}${roll.type}`)
            if (!roll.value || parseInt(roll.value) === 0) {
                continue
            }
            await new DamageRoll(`${roll.value}[${roll.type}]`).toMessage();
        }
    },
}).render({force: true});