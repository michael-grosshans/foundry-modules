const tokens = canvas.tokens.controlled;

const npcs = canvas.tokens.controlled.map(t => t.actor).filter(a => a.type ==='npc')

const party = game.actors.filter(a => a.type === 'party')[0];

const coins = npcs.reduce(
    (s, current) => ({
        cp: s.cp + current.inventory.coins.cp,
        sp: s.sp + current.inventory.coins.sp,
        gp: s.gp + current.inventory.coins.gp,
        pp: s.pp + current.inventory.coins.pp,
    }),
    {sp: 0, cp:0, gp: 0, pp: 0}
)

if (coins.cp >= 10) {
    coins.sp = coins.sp + (coins.cp - (coins.cp%10)) / 10
    coins.cp = coins.cp%10
}
if (coins.sp >= 10) {
    coins.gp = coins.gp + (coins.sp - (coins.sp%10)) / 10
    coins.sp = coins.sp%10
}

Dialog.confirm({
    title: "Loot coins",
    content: `
<table>
<tr>
  <td>PP</td>
  <td>GP</td>
  <td>SP</td>
  <td>CP</td>
</tr>
<tr>
  <td>${coins.pp}</td>
  <td>${coins.gp}</td>
  <td>${coins.sp}</td>
  <td>${coins.cp}</td>
</tr>
</table>
`,
    yes: () => {
        npcs.forEach(n => n.inventory.removeCoins(n.inventory.coins));
        party.inventory.addCoins(coins);
    },
    no: () => {},
    defaultYes: false
});