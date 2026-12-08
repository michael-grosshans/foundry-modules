/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />
const showActivitiesMacro = () => {

    const sheet = KingmakerTools.getKingdom();
    const kingdom = sheet.flags["pf2e-kingmaker-tools"]["kingdom-sheet"];

    const skillAbilities: Record<Skill, Ability> = {
        'agriculture': 'stability',
        'arts': 'culture',
        'boating': 'economy',
        'defense': 'stability',
        'engineering': 'stability',
        'exploration': 'economy',
        'folklore': 'culture',
        'industry': 'economy',
        'intrigue': 'loyalty',
        'magic': 'culture',
        'politics': 'loyalty',
        'scholarship': 'culture',
        'statecraft': 'loyalty',
        'trade': 'economy',
        'warfare': 'loyalty',
        'wilderness': 'stability'
    };

    const leaderRoleToAbility: Record<LeaderRole, Ability> = {
        'counselor': 'culture',
        'emissary': 'loyalty',
        'general': 'stability',
        'magister': 'culture',
        'ruler': 'loyalty',
        'treasurer': 'economy',
        'viceroy': 'economy',
        'warden': 'stability',
    }

    type ActivityCheck = {
        skill: Skill, minRank: SkillRank, activity: ActivityID
    }

    type ActivitySpec = {
        action: string,
        checks: ActivityCheck[];
    }

    const activities: ActivitySpec[] = [
        {
            action: "Claim Hex",
            checks: [
                {skill: "exploration", minRank: 0, activity: "claim-hex"},
                {skill: "intrigue", minRank: 0, activity: "claim-hex"},
                {skill: "wilderness", minRank: 0, activity: "claim-hex"},
                {skill: "magic", minRank: 0, activity: "claim-hex"}]
        },
        {
            action: KingmakerTools.getActivityName("establish-farmland"),
            checks: [
                {skill: "agriculture", minRank: 0, activity: "establish-farmland"},
            ]
        },
        {
            action: KingmakerTools.getActivityName("establish-work-site-lumber"),
            checks: [
                {skill: "engineering", minRank: 0, activity: "establish-work-site-lumber"},
            ]
        },
        {
            action: KingmakerTools.getActivityName("establish-work-site-mine"),
            checks: [
                {skill: "engineering", minRank: 0, activity: "establish-work-site-mine"},
            ]
        },
        {
            action: KingmakerTools.getActivityName("establish-work-site-quarry"),
            checks: [
                {skill: "engineering", minRank: 0, activity: "establish-work-site-quarry"},
            ]
        },
        {
            action: KingmakerTools.getActivityName("establish-settlement"),
            checks: [
                {skill: "engineering", minRank: 0, activity: "establish-settlement"},
                {skill: "industry", minRank: 0, activity: "establish-settlement"},
                {skill: "politics", minRank: 0, activity: "establish-settlement"},
                {skill: "scholarship", minRank: 0, activity: "establish-settlement"},
            ]
        },
    ];
    if (kingdom.unrest > 0) {
        activities.push({
            action: "Reduce Unrest",
            checks: [
                {skill: "intrigue", minRank: 0, activity: "my-infiltration"},
                {skill: "defense", minRank: 0, activity: "my-provide-care"},
                {skill: "arts", minRank: 0, activity: "my-quell-unrest"},
                {skill: "folklore", minRank: 0, activity: "my-quell-unrest"},
                {skill: "intrigue", minRank: 0, activity: "my-quell-unrest"},
                {skill: "magic", minRank: 0, activity: "my-quell-unrest"},
                {skill: "politics", minRank: 0, activity: "my-quell-unrest"},
                {skill: "warfare", minRank: 0, activity: "my-quell-unrest"},
                {skill: "arts", minRank: 0, activity: "my-rest-and-relax"},
                {skill: "boating", minRank: 0, activity: "my-rest-and-relax"},
                {skill: "scholarship", minRank: 0, activity: "my-rest-and-relax"},
                {skill: "trade", minRank: 0, activity: "my-rest-and-relax"},
                {skill: "wilderness", minRank: 0, activity: "my-rest-and-relax"}
            ]
        });
    }
    if (kingdom.ruin.corruption.value > 0) {
        activities.push({
            action: "Repair Corruption",
            checks: [
                {skill: "arts", minRank: 1, activity: "repair-reputation-corruption"},
            ]
        });
    }
    if (kingdom.ruin.crime.value > 0) {
        activities.push({
            action: "Repair Crime",
            checks: [
                {skill: "trade", minRank: 1, activity: "repair-reputation-crime"},
            ]
        });
    }
    if (kingdom.ruin.decay.value > 0) {
        activities.push({
            action: "Repair Decay",
            checks: [
                {skill: "engineering", minRank: 1, activity: "repair-reputation-decay"},
            ]
        });
    }
    if (kingdom.ruin.strife.value > 0) {
        activities.push({
            action: "Repair Strife",
            checks: [
                {skill: "intrigue", minRank: 1, activity: "repair-reputation-strife"},
            ]
        });
    }

    const calculateModifier = (skill: Skill, activity: ActivityID) => {
        const skillAbility = skillAbilities[skill];

        const abilityScore = Math.floor(kingdom.abilityScores[skillAbility] / 2) - 5;
        const profScore = kingdom.skillRanks[skill] * 2 + Math.min(kingdom.skillRanks[skill], 1) * kingdom.level
        const investedScore = Object.entries(leaderRoleToAbility)
            .filter(([_, ability]) => ability === skillAbility)
            .map(([role, _]) => role as LeaderRole)
            .filter(role => kingdom.leaders[role].invested).length > 0 ? 1 : 0;

        let modifiers = {
            untyped: 0,
            statusBonus: 0,
            statusPenalty: 0,
            circBonus: 0,
            circPenalty: 0,
        }
        modifiers = kingdom.modifiers.reduce((mods, cur) => {
            const _activities = cur.applyIf?.filter(ai => ai.in[0] === '@activity' && !ai.in[1].includes(activity)) || [];
            const _abilities = cur.applyIf?.filter(ai => ai.in[0] === '@ability' && !ai.in[1].includes(skillAbility)) || [];
            if (_activities.length > 0) {
                return mods;
            }
            if (_abilities.length > 0) {
                return mods;
            }
            switch (cur.type) {
                case "untyped":
                    mods.untyped += cur.value
                    return mods;
                case "circumstance":
                    if (cur.value > mods.circBonus) {
                        mods.circBonus = cur.value;
                        return mods;
                    }
                    if (cur.value < mods.circPenalty) {
                        mods.circPenalty = cur.value;
                        return mods;
                    }
                    return mods
                case "status":
                    if (cur.value > mods.statusBonus) {
                        mods.statusBonus = cur.value;
                        return mods;
                    }
                    if (cur.value < mods.statusPenalty) {
                        mods.statusPenalty = cur.value;
                        return mods;
                    }
                    return mods
            }
            return mods
        }, modifiers)
        if (investedScore > modifiers.statusBonus) {
            modifiers.statusBonus = investedScore;
        }
        const modScore = modifiers.circBonus + modifiers.circPenalty + modifiers.statusPenalty + modifiers.statusBonus + modifiers.untyped;
        return profScore + abilityScore + modScore;
    }

    const relevantActivities = activities
        .filter(act => act.checks.filter(check => check.minRank <= kingdom.skillRanks[check.skill]).length > 0)
        .map((act) => {
            const bestCheck = act.checks
                .map(check => ({
                    check: check,
                    modifier: calculateModifier(check.skill, check.activity)
                })).reduce((prev, next) => {
                    if (prev.modifier > next.modifier) {
                        return prev;
                    }
                    return next;
                })
            return {activity: act, bestCheck: bestCheck};
        });
    relevantActivities.sort((a, b) => a.bestCheck.modifier - b.bestCheck.modifier);


    new foundry.applications.api.DialogV2({
        window: {title: "Activities"},
        content: `
<table style="margin: 0.5em 0">
    <thead>
        <tr>
            <td>Name</td>
            <td>Activity</td>
            <td>Skill</td>
            <td>Ability</td>
            <td>Modifier</td>
        </tr>    
    </thead>
    <tbody>
    ${relevantActivities.map(act => `
        <tr>
            <td>${act.activity.action}</td>
            <td>${KingmakerTools.getActivityName(act.bestCheck.check.activity)}</td>
            <td>${KingmakerTools.displayName(act.bestCheck.check.skill)}</td>
            <td>${KingmakerTools.displayName(skillAbilities[act.bestCheck.check.skill])}</td>
            <td>${act.bestCheck.modifier}</td>
        </tr>
    `).join("")}
    </tbody>
</table>
        `,
        buttons: [
            {action: "cancel", label: "Cancel"},
        ],
        submit: async result => {
        }
    }).render({force: true});
}

showActivitiesMacro();
