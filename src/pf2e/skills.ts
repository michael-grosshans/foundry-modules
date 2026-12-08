const actor = game.actors.filter(e => e.name === 'Denis')[0];

const classGrantedSkills = actor.class?.system?.trainedSkills?.value || [];
const grantedFeatSkills = []

const extractFeats = (arrayOfFeats) => {
    return arrayOfFeats.map(f => [f.feat, ...extractFeats(f.children || [])].filter(f => f)).flat();
}
const feats = actor.feats.values().toArray().map(f => f.feats).map(fGroup => extractFeats(fGroup)).flat();
const featModifiers = [];
for (const feat in feats) {
    feat.rules.forEach(rule => {
            const pathElements = rule.path.split('.');
            if (!(rule.pathElements[0] === 'system' && rule.pathElements[1] === 'skills' && rule.pathElements[3] === 'rank') {
                return;
            }
            if (rule.key === 'ActiveEffectLike' && rule.mode === 'upgrade') {
                featModifiers.push({label: rule.label, })
            }
        }
    )
}
const classIntSkills = actor
new foundry.applications.api.DialogV2({
    window: {title: "Proficiencies"},
    content: `
<table style="margin: 0.5em 0">
    <thead>
        <tr>
            <td>Level</td>
            <td>Reason</td>
            <td>Skill</td>
            <td>Rank</td>
        </tr>    
    </thead>
    <tbody>
        ${classGrantedSkills.map(skill => `
        <tr>
            <td>1</td>
            <td>Class</td>
            <td>${skill}</td>
            <td>trained</td>
        <tr>
        `)}
    </tbody>
</table>
        `,
    buttons: [
        {action: "cancel", label: "Cancel"},
    ],
    submit: async _ => {
    }
}).render({force: true});
