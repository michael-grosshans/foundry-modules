const width = 275;
const height = 318;
const mousePosition = game.canvas.mousePosition

const mouseX = mousePosition.x;
const mouseY = mousePosition.y;
const subX = Math.floor(mouseX * 2 / width);
const subY = Math.floor(mouseY * 4 / height);

const existingTiles = canvas.scene.tiles.filter(
    (t) => (t.texture?.src || "").includes("/hextiles/")
        && t.x <= mouseX && (t.x + t.width) >= mouseX
        && t.y <= mouseY && (t.y + t.height) >= mouseY
);
const nonRedTiles = canvas.scene.tiles.filter(
    (t) => (t.texture?.src || "").includes("/hextiles/") && (t.texture.tint.r !== 1 || t.texture.tint.g !== 0 || t.texture.tint.b !== 0)
);

const distanceToCursor = (t) => Math.pow(t.x + t.width / 2 - mouseX, 2) + Math.pow(t.y + t.height / 2 - mouseY, 2)
nonRedTiles.sort((a, b) => distanceToCursor(a) - distanceToCursor(b))

const closestColor = nonRedTiles.length > 0 ? nonRedTiles[0].texture.tint : Color.fromRGB([1, 0, 0]);
let colorOptions = [
    {name: "red", color: Color.fromRGB([1, 0, 0])},
    {name: "blue", color: Color.fromRGB([0, 0, 1])},
    {name: "green", color: Color.fromRGB([0, 1, 0])},
]
const closesColorIndex = colorOptions.findIndex((opt) => closestColor.equals(opt.color))
colorOptions = [
    colorOptions[closesColorIndex],
    ...colorOptions.slice(0,closesColorIndex),
    ...colorOptions.slice(closesColorIndex+1),
]
/**
 * @param {number} offsetX
 * @param {number} offsetY
 * @param {Color} color
 * @param {"full"|"stripes"|"stripes2"} style
 * @returns {void}
 */
const place = (offsetX, offsetY, color, style) => {
    const x = (subX + offsetX) * width / 2
    const y = (subY + offsetY) * height / 6 * 1.5
    let texture = '';
    switch (style) {
        case "full":
            texture = 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Tile_White.webp';
            break;
        case "stripes":
            texture = 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Tile_Stripes_White.webp';
            break;
        case "stripes2":
            texture = 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Tile_Stripes_2_White.webp';
            break;
    }
    const tile = {
        texture: {
            src: texture,
            tint: color,
        },
        width: 275,
        height: 318,
        x: x,
        y: y,
        alpha: 0.15,
        hidden: false,
    };

    canvas.scene.createEmbeddedDocuments("Tile", [tile])
}



/**
 * @param {Color} color
 * @param {"full"|"stripes"|"stripes2"} style
 * @returns {void}
 */
const createTile = (color, style) => {
    const dX = (mouseX - subX * width / 2) / (width / 2);
    const dY = (mouseY - subY * 1.5 * height / 6) / (1.5 * height / 6);
    if (subY % 6 === 1 || subY % 6 === 2) {
        place(subX % 2 - 1, -(subY % 6), color, style)
    } else if (subY % 6 === 4 || subY % 6 === 5) {
        place(-subX % 2, -(subY % 6) + 3, color, style)
    } else if (subY % 6 === 0 && subX % 2 === 0) {
        if (dY > dX) {
            place(-1, 0, color, style)
        } else {
            place(0, -3, color, style)
        }
    } else if (subY % 6 === 0 && subX % 2 === 1) {
        if (dY > 1 - dX) {
            place(0, 0, color, style)
        } else {
            place(-1, -3, color, style)
        }
    } else if (subY % 6 === 3 && subX % 2 === 0) {
        if (dY > 1 - dX) {
            place(0, 0, color, style)
        } else {
            place(-1, -3, color, style)
        }
    } else if (subY % 6 === 3 && subX % 2 === 1) {
        if (dY > dX) {
            place(-1, 0, color, style)
        } else {
            place(0, -3, color, style)
        }
    }
}

const styleOptions = existingTiles.length > 0 ? `
  <option value="stripes">Stripes</option>
  <option value="full">Full</option>
` : `
  <option value="full">Full</option>
  <option value="stripes">Stripes</option>
`;

new foundry.applications.api.DialogV2({
    window: {title: "Choose an option"},
    content: `
<label for="color-select">Choose a color</label>
<select name="color-select" id="color-select">
  ${colorOptions.map((opt) => `<option value="${opt.name}">${opt.name}</option>`).join("")}
</select>
<label for="style-select">Choose a style</label>
<select name="style-select" id="style-select">
  ${styleOptions}
</select>
  `,
    buttons: [
        {action: "cancel", label: "Cancel"},
        {
            action: "ok",
            label: "OK",
            default: true,
            callback: (event, button, _) => ({
                color: button.form.elements["color-select"].value,
                style: button.form.elements["style-select"].value,
            })
        }
    ],
    submit: result => {
        if (result.color && result.style) {
            const colorOpt = colorOptions.find((opt) => opt.name.toLowerCase() === result.color.toLowerCase()) || {name: "red", color: Color.fromRGB([1, 0, 0])}
            createTile(colorOpt.color, result.style);
        }
    }
}).render({force: true});
