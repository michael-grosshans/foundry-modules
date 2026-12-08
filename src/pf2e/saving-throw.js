const tokens = canvas.tokens.controlled;
if (tokens.length < 1) {
    ui.notifications.warn("You must have an actor selected");
} else {
    new foundry.applications.api.DialogV2({
        window: {title: "Choose an option"},
        content: `
<label for="saving-throw">Saving Throw</label>
<select name="saving-throw" id="saving-throw">
  <option value="fortitude">Fortitude</option>
  <option value="reflex">Reflex</option>
  <option value="will">Will</option>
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
            for (let token of tokens) {
                let statistics = token.actor.saves.fortitude;
                let title = "Fortitude Save"
                switch (result.savingThrow) {
                    case "fortitude":
                        statistics = token.actor.saves.fortitude;
                        title = "Fortitude Save";
                        break;
                    case "reflex":
                        statistics = token.actor.saves.reflex;
                        title = "Reflex Save";
                        break;
                    case "will":
                        statistics = token.actor.saves.will;
                        title = "Will Save";
                        break;
                }
                await game.pf2e.Check.roll(
                    new game.pf2e.CheckModifier(
                        `<h4>${title}</h4>`,
                        statistics,
                        []
                    ), {
                        actor: token.actor,
                        type: 'saving-throw',
                        dc: parseInt(result.dc),
                        options: ['secret']
                    },
                    event
                )
            }
        },
    }).render({force: true});
}