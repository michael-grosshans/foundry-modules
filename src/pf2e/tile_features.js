const width = 275;
const height = 318;
const mousePosition = game.canvas.mousePosition
const hex = kingmaker.region.getHexFromPoint(game.canvas.mousePosition)

const mouseX = mousePosition.x;
const mouseY = mousePosition.y;
const subX = Math.floor(mouseX * 2 / width);
const subY = Math.floor(mouseY * 4 / height);
/*
function hexes(filter) {
    return Object.entries(foundry.utils.deepClone(game.settings.get("pf2e-kingmaker", "state").hexes))
        .filter((data) => filter(data[1], Number(data[0])))
        .map(a => Number(a[0]))
        .map(n => kingmaker.region.hexes.get(n))
        .filter(h => !!h);
}

 */
/**
 * @param {number} offsetX
 * @param {number} offsetY
 * @param {"quarry", "mine", "lumber", "luxury", "road", "farmland", "explored", "claimed", "cleared"} feature
 * @returns {void}
 */
const place = (offsetX, offsetY, feature) => {
    const x = (subX + offsetX) * width / 2
    const y = (subY + offsetY) * height / 6 * 1.5
    let tile = {
        texture: {
            src: '',
            tint: Color.fromRGB([1, 1, 1]),
        },
        width: 275,
        height: 318,
        x: x,
        y: y,
        alpha: 0.15,
        hidden: false,
        flags: {},
    };

    switch (feature) {
        case "road":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/ON-icon-Stable.png',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                alpha: 1.0,
                width: 64,
                height: 64,
                x: x + 105,
                y: y + 30,
                elevation: 1,
                flags: {
                },
            }
            const hasRoad = hex.data.features.some((feature) => feature.type === kingmaker.CONST.FEATURES.road.id);
            if (!hasRoad) {
                kingmaker.state.updateSource({hexes: {[hex.key]: {
                    features: [...hex.data.features, {type: kingmaker.CONST.FEATURES.road.id, name:'', discovered: true}]
                }}});
                kingmaker.state.save()
            }
            break;
        case "farmland":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Farm.svg',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                alpha: 1.0,
                width: 64 / 42 * 32,
                height: 64,
                x: x + 108,
                y: y + 230,
                elevation: 1,
                flags: {
                    'pf2e-kingmaker-tools': {
                        realmTile: {
                            "type": "farmland"
                        }
                    }
                },
            }
            break
        case "explored":
            tile = {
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
            break;
        case "claimed":
            // delete potential explored tiles
            const deleteIds = canvas.scene.tiles.filter(
                (t) => (t.texture?.src || "").includes("/hextiles/Tile_White.webp") && t.width === width && t.height === height && Math.abs(t.y-y) < 1 && Math.abs(t.x-x) < 1).map((t) => t.id)
            canvas.scene.deleteEmbeddedDocuments("Tile", deleteIds)

            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Tile_White.webp',
                    tint: Color.fromRGB([1, 0, 0]),
                },
                width: 275,
                height: 318,
                x: x,
                y: y,
                elevation: 0,
                alpha: 0.15,
                flags: {
                    'pf2e-kingmaker-tools': {
                        realmTile: {
                            "type": "claimed"
                        }
                    }
                },
            }
            break;
        case "cleared":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Tile_Border_White.webp',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                width: 275,
                height: 318,
                x: x,
                y: y,
                elevation: 1,
                alpha: 1.00,
                flags: {
                    'mig-tools': {
                        tileType: 'cleared'
                    }
                }
            }
            break;
        case "luxury":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/ON-icon-Enchanting.png',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                alpha: 1.0,
                width: 64,
                height: 64,
                x: x + 200,
                y: y + 170,
                elevation: 1,
                flags: {
                    'pf2e-kingmaker-tools': {
                        realmTile: {
                            "type": "luxuryWorksite"
                        }
                    }
                },
            }
            break;
        case "lumber":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/ON-mapicon-Lumbermill.png',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                alpha: 1.0,
                width: 64,
                height: 64,
                x: x + 200,
                y: y + 90,
                elevation: 1,
                flags: {
                    'pf2e-kingmaker-tools': {
                        realmTile: {
                            "type": "lumberCamp"
                        }
                    }
                },
            }
            break;
        case "mine":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Mine.svg',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                alpha: 1.0,
                width: 64,
                height: 64,
                x: x + 10,
                y: y + 90,
                elevation: 1,
                flags: {
                    'pf2e-kingmaker-tools': {
                        realmTile: {
                            "type": "mine"
                        }
                    }
                },
            }
            break;
        case "quarry":
            tile = {
                texture: {
                    src: 'https://assets.forge-vtt.com/6666a740c2b2ac03110b440c/hextiles/Passesicon.webp',
                    tint: Color.fromRGB([1, 1, 1]),
                },
                alpha: 1.0,
                width: 64 / 43 * 40,
                height: 64,
                x: x + 10,
                y: y + 170,
                elevation: 1,
                flags: {
                    'pf2e-kingmaker-tools': {
                        realmTile: {
                            "type": "quarry"
                        }
                    }
                },
            }
            break;
    }

    canvas.scene.createEmbeddedDocuments("Tile", [tile])
}

/**
 * @param {"quarry", "mine", "lumber", "luxury", "road", "farmland", "explored", "claimed", "cleared"} feature
 * @returns {void}
 */
const createTile = (feature) => {
    const dX = (mouseX - subX * width / 2) / (width / 2);
    const dY = (mouseY - subY * 1.5 * height / 6) / (1.5 * height / 6);
    if (subY % 6 === 1 || subY % 6 === 2) {
        place(subX % 2 - 1, -(subY % 6), feature)
    } else if (subY % 6 === 4 || subY % 6 === 5) {
        place(-subX % 2, -(subY % 6) + 3, feature)
    } else if (subY % 6 === 0 && subX % 2 === 0) {
        if (dY > dX) {
            place(-1, 0, feature)
        } else {
            place(0, -3, feature)
        }
    } else if (subY % 6 === 0 && subX % 2 === 1) {
        if (dY > 1 - dX) {
            place(0, 0, feature)
        } else {
            place(-1, -3, feature)
        }
    } else if (subY % 6 === 3 && subX % 2 === 0) {
        if (dY > 1 - dX) {
            place(0, 0, feature)
        } else {
            place(-1, -3, feature)
        }
    } else if (subY % 6 === 3 && subX % 2 === 1) {
        if (dY > dX) {
            place(-1, 0, feature)
        } else {
            place(0, -3, feature)
        }
    }
}


const styleOptions = `
  <option value="explored">Explore Hex</option>
  <option value="claimed">Claim Hex</option>
  <option value="road">Road</option>
  <option value="farmland">Farmland</option>
  <option value="quarry">Quarry</option>
  <option value="mine">Mine</option>
  <option value="lumber">Lumber Camp</option>
  <option value="luxury">Luxury Worksite</option>
  <option value="cleared">Clear Hex</option>
`;

new foundry.applications.api.DialogV2({
    window: {title: "Choose an option"},
    content: `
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
                style: button.form.elements["style-select"].value,
            })
        }
    ],
    submit: result => {
        if (result.style) {
            createTile(result.style);
        }
    }
}).render({force: true});
