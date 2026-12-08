/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />
const showStructuresMacro = () => {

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
        skill: Skill, rank: SkillRank, minRank: SkillRank, dc: number | undefined
    }


    type StructureSpec = {
        structure: string,
        checks: ActivityCheck[];
    }

    const fromStructure = (id: StructureID): StructureSpec[] => {
        const structures = KingmakerToolsStructures.getStructureData().filter(s => s.id === id);
        if (structures.length === 0) {
            return [];
        }
        const structure = structures[0];
        const skills = structure.construction?.skills || [];
        if (skills.length === 0) {
            return [];
        }
        return [
            {
                structure: KingmakerTools.getDisplayValue(structure.id),
                checks:
                    skills.map(s => ({
                        skill: s.skill,
                        minRank: s.proficiencyRank || 0,
                        activity: 'build-structure',
                        dc: structure.construction?.dc,
                        rank: kingdom.skillRanks[s.skill],
                    }))
            }
        ];
    }
    const structures: StructureSpec[] = [];
    const ids : StructureID[] =
    [
        'inn-vk',
        'houses',
        'tavern-dive-vk',
        'general-store',
        'shrine',
    ];
    ids.forEach(id => structures.push(...fromStructure(id)));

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

    const relevantActivities = structures
        .map((act) => {
            const bestCheck = act.checks
                .map(check => ({
                    check: check,
                    modifier: calculateModifier(check.skill, 'build-structure')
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
            <td>Skill</td>
            <td>Ability</td>
            <td>Modifier</td>
            <td>DC</td>
            <td>Rank</td>
            <td>Rank (min)</td>
            <td>Available</td>
        </tr>    
    </thead>
    <tbody>
    ${relevantActivities.map(act => `
        <tr>
            <td>${act.activity.structure}</td>
            <td>${KingmakerTools.displayName(act.bestCheck.check.skill)}</td>
            <td>${KingmakerTools.displayName(skillAbilities[act.bestCheck.check.skill])}</td>
            <td>${act.bestCheck.modifier}</td>
            <td>${act.bestCheck.check.dc ?? ''}</td>
            <td>${KingmakerTools.getRankName(act.bestCheck.check.rank)}</td>
            <td>${KingmakerTools.getRankName(act.bestCheck.check.minRank)}</td>
            <td>${act.bestCheck.check.rank >=act.bestCheck.check.minRank ? '✅' : '❌'} </td>
        </tr>
    `).join("")}
    </tbody>
</table>
        `,
        buttons: [
            {action: "cancel", label: "Cancel"},
        ],
        submit: async _ => {
        }
    }).render({force: true});
}

showStructuresMacro();
