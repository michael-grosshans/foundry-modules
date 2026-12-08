const sheet = game.actors.filter(a => a.flags["pf2e-kingmaker-tools"] && a.flags["pf2e-kingmaker-tools"]["kingdom-sheet"])[0];
if (!sheet) {
    ui.notifications.warn("No party sheet found!");
}

const kingdom = sheet.flags["pf2e-kingmaker-tools"]["kingdom-sheet"];
await sheet.update({
    flags: {
        "pf2e-kingmaker-tools": {
            "kingdom-sheet": {
                modifiers: [...kingdom.modifiers], ...[{
                    "name": "Boost Culture: Used Last Turn",
                    "consumedAfterRoll": false,
                    "type": "untyped",
                    "applyIf": [{"in": ["@activity", ["my-boost-culture"]]}],
                    "enabled": true,
                    "value": -2
                }]
            }
        }
    }
})