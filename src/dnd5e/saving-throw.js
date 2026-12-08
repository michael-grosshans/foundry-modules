const abilities = {
    str: "Strength",
    dex: "Dexterity",
    con: "Constitution",
    int: "Intelligence",
    wis: "Wisdom",
    cha: "Charisma",
}
const tokens = canvas.tokens.controlled;
if (tokens.length < 1) {
    ui.notifications.warn("You must have an actor selected");
} else {
    new foundry.applications.api.DialogV2({
        window: {title: "Choose an option"},
        content: `
<label for="saving-throw">Saving Throw</label>
<select name="saving-throw" id="saving-throw">
<option value="str">${abilities.str}</option>
<option value="dex">${abilities.dex}</option>
<option value="con">${abilities.con}</option>
<option value="int">${abilities.int}</option>
<option value="wis">${abilities.wis}</option>
<option value="cha">${abilities.cha}</option>
</select>
<label for="input-dc">DC</label>
<input name="input-dc" id="input-dc" type="number"/>        
        `,
        buttons: [
            {action: "cancel", label: "Cancel"},
            {
                action: "roll", label: "Roll", default: true,
                callback: (event, button, _) => ({
                    savingThrow: button.form.elements["saving-throw"].value,
                    dc: button.form.elements["input-dc"].value,
                }),
            }
        ],
        submit: async result => {
            if (result === "cancel") return;
            const formula = `1d20+@abilities.${result.savingThrow}.save`;
            let idx = 0;
            for (let token of tokens) {
                const roll = new CONFIG.Dice.D20Roll(
                    formula,token.actor.system,
                    {targetValue: result.dc, critical: 20, fumble: 1}
                );
                await roll.evaluate();
                await ChatMessage.implementation.create({
                    content:23,
                    speaker: {
                        actor: token.actor.id,
                        alias: `${token.actor.name} [${idx}]`,
                        scene: game.canvas.scene.id,
                        token: token.id,
                    },
                    rolls: [roll],
                    sound:CONFIG.sounds.dice
                }, {rollMode:"roll"})
                idx++
            }
        },
    }).render({force: true});
}