const tokens = canvas.tokens.controlled;

const getLightExposure = (token) => {
    token = token instanceof Token ? token : token.object;

    if (token.document.hasStatusEffect(CONFIG.specialStatusEffects.INVISIBLE)) return undefined;

    const scene = token.scene;
    if (
        scene !== canvas.scene ||
        !scene.tokenVision ||
        scene.environment.darknessLevel < scene.environment.globalLight.darkness.max
    )
        return undefined;

    const center = token.document.center;
    let exposure = "none";

    for (const light of canvas.effects.lightSources) {
        if (!light.active || light instanceof foundry.canvas.sources.GlobalLightSource) continue;

        const bright = light.data.bright;
        const dim = light.data.dim;

        if (light.object === token) {
            if (bright) return "bright";
            if (dim) exposure = "dim";
            continue;
        }

        if (!light.shape.contains(center.x, center.y)) {
            continue;
        }

        if (light.ratio === 1 && bright > 0) {
            return "bright";
        }

        if (light.ratio === 0 && bright > 0) {
            exposure = "dim";
            continue;
        }

        const distance = new Ray(light, center).distance;
        if (distance <= bright) {
            return "bright";
        } else {
            exposure = "dim";
            continue;
        }
    }

    return exposure;
}

Dialog.prompt({
    title: "Light Exposure",
    content: `
<table>
${tokens.map(t => `
<tr>
  <td>${t.actor.name}</td>
  <td>${getLightExposure(t, true)}</td>
</tr>
`).join("")}
</table>
`,
});