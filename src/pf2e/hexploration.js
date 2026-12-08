const width = 275;
const height = 318;
const mousePosition = game.canvas.mousePosition

const mouseX = mousePosition.x;
const mouseY = mousePosition.y;
const subX = Math.floor(mouseX * 2 / width);
const subY = Math.floor(mouseY * 4 / height);

const hex = kingmaker.region.getHexFromPoint(mousePosition)

const hasRoad = hex.data.features.some((feature) => feature.type === kingmaker.CONST.FEATURES.road.id);
const terrain = kingmaker.CONST.TERRAIN[hex.data.terrain];
const travel = kingmaker.CONST.TRAVEL[hex.data.travel];
const travelAction = travel.multiplier > 1 && hasRoad ? travel.multiplier - 1 : travel.multiplier
const reconnoiterAction = travel.multiplier

let encounterDC = 20;
const rollByRegion = {
    "NA": "", // None
    "BV": "", // Brevoy (no roll table)
    "RL": "e0qUktLA6NeHyGG5", // Rostland Hinterlands
    "GB": "bKkzy29WWuzCOFgj", // Greenbelt
    "TW": "4QB0PrtFdXZJWd5x", // Tuskwater
    "KL": "NwaHA1vHVOaUq63p", // Kamelands
    "NM": "iFoRYY5wiPKOmTfN", // Narlmarches
    "SH": "Va5sUYcn7LfnC8WK", // Sellen Hills",
    "DS": "rmhKygkrm9VadHFb", // Dunsward
    "NH": "e5jmGTHt1HcACqeq", // Nomen Heights
    "LV": "qcKWG8o0vGnWUvfa", // Tors of Levenies
    "HT": "de2YlrA7ib3zlfNK", // Hooktongue
    "DR": "ptH6ykgB4bSvg3y1", // Drelev
    "TL": "UG6iZOna574UTLbH", // Tiger Lords
    "RU": "Ymo6M197Gt4qokI7", // Rushlight
    "GL": "InbYo8LNqG1499q8", // Glenebon Lowlands
    "PX": "o6LvqawLR7s4MyUn", // Pitax
    "GU": "cgFjAQWEAIziMVUj", // Glenebon Uplands
    "NU": "iV3KmMbEkPWopcrt", // Numeria
    "TV": "00e1jC3T6cMLZd4h", // Thousand Voices
    "BR": "OF3KO2RIvryDXqCE", // Branthlend Mountains
};

// central
const rumors = {
    "central": "knOlTvcNwfJu4uQf",
    "east": "jta9xjZAk8D1kzis",
    "west": "QYZxKeYCMmqxHTYL",
    "pitax": "g1V6P6vpPnl9URY7",
}
const rumorsByRegion = {
    "NA": "", // None
    "BV": "", // Brevoy (no roll table)
    "RL": "central", // Rostland Hinterlands
    "GB": "central", // Greenbelt
    "TW": "central", // Tuskwater
    "KL": "central", // Kamelands
    "NM": "central", // Narlmarches
    "SH": "central", // Sellen Hills",
    "DS": "east", // Dunsward
    "NH": "east", // Nomen Heights
    "LV": "east", // Tors of Levenies
    "HT": "west", // Hooktongue
    "DR": "west", // Drelev
    "TL": "west", // Tiger Lords
    "RU": "pitax", // Rushlight
    "GL": "pitax", // Glenebon Lowlands
    "PX": "pitax", // Pitax
    "GU": "pitax", // Glenebon Uplands
    "NU": "pitax", // Numeria
    "TV": "pitax", // Thousand Voices
    "BR": "pitax", // Branthlend Mountains
};

switch (terrain.id) {
    case kingmaker.CONST.TERRAIN.forest.id:
    case kingmaker.CONST.TERRAIN.swamp.id:
    case kingmaker.CONST.TERRAIN.wetlands.id:
    case kingmaker.CONST.TERRAIN.hills.id:
        encounterDC = 14;
        break;
    case kingmaker.CONST.TERRAIN.lake.id:
        encounterDC = 17;
        break;
    case kingmaker.CONST.TERRAIN.plains.id:
        encounterDC = 12;
        break;
    case kingmaker.CONST.TERRAIN.mountains.id:
        encounterDC = 16;
        break;
}
new foundry.applications.api.DialogV2({
    window: {title: "Choose an option"},
    content: `
<div style="display: flex;flex-direction: column;flex-wrap: wrap;justify-content: space-around;">
    <table style="width:auto; margin:1rem 0;" >
        <tr>
            <th>Speed</th>
            <th>Activities</th>
        </tr>
        <tr>
            <td>10ft or less</td>
            <td>1/2</th>
        </tr>
        <tr>
            <td>15-25ft</td>
            <td>1</th>
        </tr>
        <tr>
            <td>30-40ft</td>
            <td>2</th>
        </tr>
        <tr>
            <td>45-55ft</td>
            <td>3</th>
        </tr>
        <tr>
            <td>60ft or more</td>
            <td>4</th>
        </tr>
    </table>
    <table style="width:auto; margin:1rem 0;">
        <tr>
            <td>Terrain</td>
            <td>${game.i18n.localize(terrain.label)}</th>
        </tr>
        <tr>
            <td>Roads</td>
            <td>${hasRoad}</th>
        </tr>
        <tr>
            <td>Travel</td>
            <td>${travelAction}</th>
        </tr>
        <tr>
            <td>Reconnoiter</td>
            <td>${reconnoiterAction}</th>
        </tr>
        <tr>
            <td>Encounter DC</td>
            <td>${encounterDC}</th>
        </tr>
    </table>
    <div>
        <label for="speed">Travel Speed</label>
        <select name="speed" id="speed">
            <option value="0.5">10ft or less</option>
            <option value="1">15-25ft</option>
            <option value="2" selected="selected">30-40ft</option>
            <option value="3">45-55ft</option>
            <option value="4">60ft or more</option>
        </select>
    </div>
    <div style="margin-top:0.5rem">
        <label for="reconnoiter">Reconnoiter</label>
        <input name="reconnoiter" id="reconnoiter" type="checkbox" checked/>
    </div>
    <div style="margin-top:0.5rem">
        <label for="travel">Travel</label>
        <input name="travel" id="travel" type="checkbox" checked/>
    </div>
</div>
`,
    buttons: [
        {action: "cancel", label: "Cancel"},
        {
            action: "roll", label: "Roll", default: true,
            callback: (_, button, __) => ({
                travel: button.form.elements['travel'].checked,
                reconnoiter: button.form.elements['reconnoiter'].checked,
                speed: parseFloat(button.form.elements['speed'].value),
            }),
        }
    ],
    submit: async result => {
        if (result === "roll") return;

        const actions = (result.travel ? travelAction : 0) + (result.reconnoiter ? reconnoiterAction : 0)
        const days = Math.ceil(actions / result.speed);
        game.time.advance(days * 24 * 60 * 60);
        if (result.reconnoiter) {
            createTile();
        }
        await rollEncounter();
    }
}).render({force: true});

const rollEncounter = async () => {
    // roll flat check based on terrain
    const flatCheckResult = (await (new Roll(`1d20[Flat Check DC ${encounterDC}]`).evaluate()));
    await flatCheckResult.toMessage(undefined, {rollMode: foundry.CONST.DICE_ROLL_MODES.BLIND});
    if (parseInt(flatCheckResult.result) < encounterDC) return
    // roll encounter type
    if (Math.random() > 0.3) {
        // roll encounter from "Creature" table
        const regionTableId = rollByRegion[hex.data.zone]
        if (!regionTableId) return;
        const regionTable = await game.packs.get("pf2e-kingmaker-tools.kingmaker-tools-random-encounters").getDocument(regionTableId);
        await regionTable.draw({rollMode: foundry.CONST.DICE_ROLL_MODES.BLIND})
    } else {
        // roll encounter from "Rumors" table
        const rumor = rumorsByRegion[hex.data.zone]
        if (!rumor) return;
        const rumorTable = game.collections.get("RollTable").get(rumors[rumor]);
        await rumorTable.draw({rollMode: foundry.CONST.DICE_ROLL_MODES.BLIND})
    }
}

const createTile = () => {
    const dX = (mouseX - subX * width / 2) / (width / 2);
    const dY = (mouseY - subY * 1.5 * height / 6) / (1.5 * height / 6);
    if (subY % 6 === 1 || subY % 6 === 2) {
        place(subX % 2 - 1, -(subY % 6))
    } else if (subY % 6 === 4 || subY % 6 === 5) {
        place(-subX % 2, -(subY % 6) + 3)
    } else if (subY % 6 === 0 && subX % 2 === 0) {
        if (dY > dX) {
            place(-1, 0)
        } else {
            place(0, -3)
        }
    } else if (subY % 6 === 0 && subX % 2 === 1) {
        if (dY > 1 - dX) {
            place(0, 0)
        } else {
            place(-1, -3)
        }
    } else if (subY % 6 === 3 && subX % 2 === 0) {
        if (dY > 1 - dX) {
            place(0, 0)
        } else {
            place(-1, -3)
        }
    } else if (subY % 6 === 3 && subX % 2 === 1) {
        if (dY > dX) {
            place(-1, 0)
        } else {
            place(0, -3)
        }
    }
}

const place = (offsetX, offsetY) => {
    const x = (subX + offsetX) * width / 2
    const y = (subY + offsetY) * height / 6 * 1.5
    let tile = {
        texture: {
            src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Tile_White.webp',
            tint: Color.fromRGB([0, 1, 0]),
        },
        width: width,
        height: height,
        x: x,
        y: y,
        elevation: 0,
        alpha: 0.15,
        flags: {},
    }

    canvas.scene.createEmbeddedDocuments("Tile", [tile])
}
