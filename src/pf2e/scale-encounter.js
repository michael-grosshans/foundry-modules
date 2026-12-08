const tokens = canvas.tokens.controlled;

const weakLevel = (level) => level === -1 ? -2 : (level <= 1 ? -1 : level - 1);
const eliteLevel = (level) => level < 1 ? level + 2 : level + 1;
/**
 * @param creature number
 * @param party number
 * @returns number
 */
const creatureXP = (creature, party) => {
    const diff = creature - party;
    if (diff < -4) {
        return 0;
    }
    if (diff > 4) {
        return 160;
    }
    switch (diff) {
        case -4:
            return 10;
        case -3:
            return 15;
        case -2:
            return 20;
        case -1:
            return 30;
        case 0:
            return 40;
        case 1:
            return 60;
        case 2:
            return 80;
        case 3:
            return 120;
        case 4:
            return 160;
    }
}

/**
 * @param budget number
 * @returns {"trivial", "low", "moderate", "severe", "extreme"}
 */
const encounterDifficulty = (budget, size) => {
    if (budget <= 40) {
        return "trivial";
    }
    if (budget <= 60) {
        return "low";
    }
    if (budget <= 80) {
        return "moderate";
    }
    if (budget <= 120) {
        return "severe";
    }
    return "extreme"
}

/**
 * @param difficulty {"trivial", "low", "moderate", "severe", "extreme"}
 * @param size {4,5,6}
 * @returns number
 */
const encounterBudget = (difficulty, size) => {
    const additionalPlayers = size - 4;
    let adjustment = 0;
    let base = 0;
    switch (difficulty) {
        case "trivial":
            base = 40;
            adjustment = 10;
            break;
        case "low":
            base = 60;
            adjustment = 20;
            break;
        case "moderate":
            base = 80;
            adjustment = 20;
            break;
        case "severe":
            base = 120;
            adjustment = 30;
            break;
        case "extreme":
            base = 160;
            adjustment = 40;
            break;
    }
    return base + additionalPlayers * adjustment;
}

/**
 * @param level number
 * @param size number
 * @returns {void}
 */
const calculate = async (level, size) => {
    const budget = tokens.map(t => creatureXP(t.actor.level, level)).reduce((a, b) => a + b)
    const difficulty = encounterDifficulty(budget, size);
    const actors = [];
    tokens.forEach(t => {
        if (actors.find((a) => a.id === t.actor.id)) {
            return;
        }
        actors.push(t.actor);
    })
    const content = `
<table style="width:auto">
  <tr>
    <th>XP Budget</th>
    <th>Difficulty</th>
  </tr>
  <tr>
    <td>${budget}</td>
    <td>${difficulty}</th>
  </tr>
</table>

<table style="width:auto">
  <tr>
    <th></th>
    <th>4</th>
    <th>5</th>
    <th>6</th>
  </tr>
  <tr>
    <td>Budget</td>
    <td>${encounterBudget(difficulty, 4)}</td>
    <td>${encounterBudget(difficulty, 5)}</td>
    <td>${encounterBudget(difficulty, 6)}</td>
  </tr>
</table>

<table style="width:auto">
  <tr>
    <th></th>
    <th>Weak</th>
    <th>Normal</th>
    <th>Elite</th>
  </tr>
  ${actors.map((a) => `
   <tr>
    <td>${a.name}</td>
    <td>${creatureXP(weakLevel(a.level), level)}</td>
    <td>${creatureXP(a.level, level)}</td>
    <td>${creatureXP(eliteLevel(a.level), level)}</td>
  </tr>
  `).join("\n")}
</table>


`
    await new foundry.applications.api.DialogV2({
        window: {title: "Scaling"},
        content: content,
        buttons: [
            {action: "confirm", label: "Confirm"}
        ],
    }).render({force: true});
};

if (tokens.length < 1) {
    ui.notifications.warn("You must have an actor selected");
} else {
    new foundry.applications.api.DialogV2({
        window: {title: "Setup Group"},
        content: `
<div style="display: flex;flex-direction: row;flex-wrap: wrap;justify-content: space-around;">
    <div style="display: flex;flex-direction: column;">
        <label for="group-level">Group Level</label>
        <input name="group-level" id="group-level" type="number" min="1" max="20" value="1" on/>        
    </div>
    <div style="display: flex;flex-direction: column;">
        <label for="group-size">Original Group Size</label>
        <input name="group-size" id="group-size" type="number" min="1" max="6" value="4"/>        
    </div>
</div>
        `,
        buttons: [
            {
                action: "calculate", label: "Calculate", default: true,
                callback: (event, button, _) => ({
                    type: "calculate",
                    level: parseInt(button.form.elements["group-level"].value),
                    size: parseInt(button.form.elements["group-size"].value),
                }),
            }
        ],
        submit: async result => {
            if (!result.type || result.type !== "calculate") return;
            return calculate(result.level, result.size)
        },
    }).render({force: true});
}
