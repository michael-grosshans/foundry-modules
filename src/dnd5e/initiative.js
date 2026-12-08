const tokens = canvas.tokens.controlled;

if (!game.combat) {
    ui.notifications.warn("No combat started");
} else if (tokens.length !== 1) {
    ui.notifications.warn("You must have exactly one actor selected");
} else {
    new foundry.applications.api.DialogV2({
        window: {title: "Set Initiative"},
        content: `
<label for="initiative">Initiative</label>
<input name="initiative" id="initiative" type="number"/>        
        `,
        buttons: [
            {action: "cancel", label: "Cancel"},
            {
                action: "set", label: "Set", default: true,
                callback: (event, button, _) => ({
                    initiative: button.form.elements["initiative"].value
                }),
            }
        ],
        submit: async result => {
            if (result === "cancel") return;
            const selected = tokens[0];
            const matchingCombatants = game.combat.combatants.filter(c => c.actorId === selected.actor.id);
            if (matchingCombatants.length === 1) {
                matchingCombatants[0].update({initiative: result.initiative})
            } else if (matchingCombatants.length === 0) {
                game.combat.createEmbeddedDocuments('Combatant', [{actorId: selected.actor.id, tokenId: selected.id, initiative: result.initiative, sceneId: game.canvas.scene.id}])
            }
        },
    }).render({force: true});
}