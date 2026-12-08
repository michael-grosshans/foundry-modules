/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />
const KingmakerTools = {
    saveKingdom: async (sheet: PartySheetWithKingdom, data: Partial<Kingdom>) =>
        sheet.update({flags: {"pf2e-kingmaker-tools": {"kingdom-sheet": data}}}),

    getKingdom: (): PartySheetWithKingdom => {

        const partySheet = game.actors.filter(a => a.flags["pf2e-kingmaker-tools"] && a.flags["pf2e-kingmaker-tools"]["kingdom-sheet"])[0] as unknown as PartySheetWithKingdom;
        if (!partySheet) {
            ui.notifications.warn("No party sheet found!");
        }

        return partySheet;
    },
    getRankName: (rank: SkillRank): string => {
        switch (rank) {
            case 0:
                return 'untrained';
            case 1:
                return 'trained';
            case 2:
                return 'expert';
            case 3:
                return 'master';
            case 4:
                return 'legend';
        }
    },
    getActivityName: (activity: ActivityID) => KingmakerTools.getDisplayValue(activity),
    getDisplayValue: (id: string) => {
        let _id: string = id
        if (_id.startsWith("my-")) {
            _id = id.slice(3)
        }
        const parts = _id.split("-")
        return parts.map(value => {
            if (value.length === 0 || value === 'and') {
                return value
            }
            return value.charAt(0).toUpperCase() + value.slice(1)
        }).join(" ")
    },
    displayName: (value: LeaderRole | Skill | Ability | Ruin) => value.charAt(0).toUpperCase() + value.slice(1),
}