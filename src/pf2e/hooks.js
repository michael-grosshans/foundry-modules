/**
 * @param {{turns: number, ability: string, value: number, name: string}} data
 */
const kingdomModifierHook = "kingdomModifierHook"

const kingdomModifierHookCb = (data) => {
    const kingdomSheet = game.actors.filter(a => a.flags['pf2e-kingmaker-tools'] && a.flags['pf2e-kingmaker-tools']['kingdom-sheet'])[0]
    if (!kingdomSheet) {
        ui.notifications.warn('No kingdom sheet found!');
    }

    // find kingdom app
    const kingdomApp = Object.values(kingdomSheet.apps).filter(app => app.id === 'kingdom-app')[0];
    if (!kingdomApp) {
        ui.notifications.warn('No kingdom app found!');
    }

    kingdomApp.saveKingdom({
        modifiers: [...kingdomApp.getKingdom().modifiers, {
            'turns': data.turns,
            'enabled': true,
            'abilities': [data.ability],
            'value': data.value,
            'name': data.name,
            'type': 'circumstance'
        }]
    });
}
