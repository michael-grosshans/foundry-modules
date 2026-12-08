// IDEA:
const fixBuildingsMacro = async () => {

    const newStructures = KingmakerToolsStructures.getStructureData();
    const existingStructures = KingmakerToolsStructures.getStructureActors();

    const getID = (structure: StructureRef | Structure): StructureID => {
        const _structure = structure as any;
        return _structure['ref'] || _structure['id'];
    }
    for (let existing of existingStructures) {
        const id = getID(existing.flags["pf2e-kingmaker-tools"].structureData);

        const candidates = newStructures.filter(s => s.id === id);
        if (candidates.length !== 1) {
            ui.notifications.warn(`no unique mapping found for ${id}`)
            continue
        }
        const candidate = candidates[0];
        const description = notes[id];
        // translate
        candidate.name = KingmakerToolsStructures.translate(candidate.name);
        if (candidate.notes) {
            candidate.notes = KingmakerToolsStructures.translate(candidate.notes);
        }
        await existing.update({system: {details: {publicNotes: description}}});
        await existing.unsetFlag("pf2e-kingmaker-tools", "structureData");
        await existing.setFlag("pf2e-kingmaker-tools", "structureData", candidate);
    }
    ui.notifications.warn("migration completed")

};
const notes: Partial<Record<StructureID, string>> = {
    "academy": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 52 RP, 12 Lumber, 6 Luxuries, 12 Stone<br />" +
        "<strong>Construction</strong> Scholarship DC 27<br />" +
        "<strong>Upgrade From </strong>Library<br />" +
        "<strong>Upgrade To </strong>Military Academy, University<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Fortune: Fame<br />" +
        "<strong>Effects</strong> While in a settlement with an Academy, you gain a +2 item bonus to Lore checks made to Recall Knowledge while Investigate, to all checks made while Researching, and to Decipher Writing.</span></p>",
    "alchemy-laboratory": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 18 RP, 2 Ore, 5 Stone<br />" +
        "<strong>Construction</strong> Industry DC 16<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Demolish<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level for the purposes of determining which alchemical items are readily available for sale in that settlement. This effect stacks up to three times. Checks attempted to Identify Alchemy in any settlement with at least one alchemy laboratory gain a +1 item bonus.</span></p>",
    "arcanists-tower": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 30 RP, 6 Ore<br />" +
        "<strong>Construction</strong> Magic DC 20<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Magic<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level for the purposes of determining which arcane magic items are readily available for sale in that settlement. This effect stacks up to three times. While in a settlement with an arcanist's tower, you gain a +1 item bonus to checks made to Borrow an Arcane Spell or Learn a Spell.</span></p>",
    "arena": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 40 RP, 6 Lumber, 12 Stone<br />" +
        "<strong>Construction</strong> Warfare DC 26<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Repair: Unrest using Warfare<br />" +
        "<strong>Effects</strong> An arena lets you to retrain combat-themed feats more efficiently while in the settlement; doing so takes only 5 days rather than a week of downtime.</span></p>",
    "bank-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 28 RP, 4 Ore, 6 Stone<br />" +
        "<strong>Construction</strong> Trade DC 20<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Special: Tap Treasury, Resource: Capital Investment, and Bonus: Boost Economy<br />" +
        "<strong>Effects</strong> The Resource: Capital Investment Leadership activity can be used only within the influence area of a settlement with a bank.</span></p>",
    "barracks": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 2 Lumber, 1 Stone<br />" +
        "<strong>Construction</strong> Defense DC 16<br />" +
        "<strong>Upgrade To </strong>Garrison<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Garrison Army, Recover Army, or Recruit Army (see Appendix 3)<br />" +
        "<strong>Effects</strong> Barracks aid in the recruitment of armies and in helping soldiers recover from battle. The first time you build a barracks in any settlement, reduce Unrest by 1.</span></p>",
    "brewery": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Agriculture DC 15<br />" +
        "<strong>Item Bonus</strong> +1 Special (Kingdom): Establish Trade Agreement<br />" +
        "<strong>Effects</strong> When you build a brewery, reduce Unrest by 1 as long as you have fewer than 4 breweries in the settlement at that time.</span></p>",
    "bridge": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 6 RP, 1 Lumber</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Engineering DC 16<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> A bridge allows an island settlement to provide influence (see Influence), negates the Trade penalty for island settlements (see Land Borders), and allows travel over its associated Water Border with ease (see Navigating an Urban Grid). Bridges can only be built on Water Borders. When you build a bridge, check the “Bridge” box on one of the Water Borders on your Urban Grid to indicate its location.</span></p>",
    "bridge-stone": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 6 RP, 1 Stone</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Engineering DC 16<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> A bridge allows an island settlement to provide influence (see Influence), negates the Trade penalty for island settlements (see Land Borders), and allows travel over its associated Water Border with ease (see Navigating an Urban Grid). Bridges can only be built on Water Borders. When you build a bridge, check the “Bridge” box on one of the Water Borders on your Urban Grid to indicate its location.</span></p>",
    "castle-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 54 RP, 12 Lumber, 12 Stone<br />" +
        "<strong>Construction</strong> Defense, Industry, Magic, or Statecraft DC 26<br />" +
        "<strong>Upgrade From </strong>Town Hall<br />" +
        "<strong>Upgrade To </strong>Palace<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to New Leadership, Special: Pledge of Fealty, Special: Send Diplomatic Envoy, Resource: Manage Trade Agreements, Special: Relocate Capital, and +2 item bonus to Garrison Army, Recover Army, or Recruit Army<br />" +
        "<strong>Effects</strong> The first time you build a castle each Kingdom turn, reduce Unrest by 1d4. A castle in a capital allows PC leaders to take 3 Leadership activities during the Activity phase of a Kingdom turn rather than 2.</span></p><p>A Settlement with a Castle gains two Settlement Actions per Turn and increases the limit on Civic Activities per Turn in that Settlement from one to three.</p><p>If three Build Structure activities are taken within the settlement in a Turn (whether using the Settlement's actions or a Leader's action), at least one of the three must be used to build a Structure with the Infrastructure Trait.</p><p>If the Settlement has reached Town size, it produces one Resource Die per Turn. If it has reached City size, this increases to two RD per Turn. If it has reached Metropolis size, this increases to three RD per Turn. These Resource Dice are in addition to the one Resource Die a City or Metropolis generates by itself.</p>",
    "cathedral": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 58 RP, 20 Lumber, 20 Stone<br />" +
        "<strong>Construction</strong> Folklore DC 34<br />" +
        "<strong>Upgrade From </strong>Temple<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to Repair: Unrest using Folklore, and Repair Reputation (Corruption)<br />" +
        "<strong>Effects</strong> The first time you build a cathedral in a turn, reduce Unrest by 4. While in a settlement with a cathedral, you gain a +3 item bonus to Lore and Religion checks made to Recall Knowledge while Investigating, and to all faith-themed checks made while Researching. Treat the settlement's level as three levels higher than its actual level for the purposes of determining what divine magic items are available for sale in that settlement. This effect does not stack with the similar effect granted by shrines or temples.</span></p>",
    "cemetery": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 4 RP, 1 Stone<br />" +
        "<strong>Construction</strong> Folklore DC 15<br />" +
        "<strong>Effects</strong> Giving the citizens a place to bury and remember their departed loved ones helps to temper Unrest gained from dangerous events. If you have at least one cemetery in a settlement, reduce Unrest gained from any dangerous settlement events in that particular settlement by 1 (to a maximum of 4 for four cemeteries). The presence of a cemetery provides additional effects during certain kingdom events.</span></p>",
    "construction-yard-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 40 RP, 10 Lumber, 10 Stone<br />" +
        "<strong>Construction</strong> Engineering DC 27 <br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Build Roads, Build Structure, Irrigation and to Repair Reputation (Decay)</span></p><p><span >A Settlement with at least one Construction Yard increases the RP per Turn limit per Structure by two for that Settlement. For Structures with the Residential trait, the limit is increased by three instead. For Structures with the Edifice trait, the limit is only increased by one, not two. If using a Palace’s ability to construct a Structure in a different Settlement, the RP limit for the Palace’s Settlement is used.</span></p>",
    "dump": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 4 RP<br />" +
        "<strong>Construction</strong> Industry DC 16<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Demolish<br />" +
        "<strong>Effects</strong> Certain events have a more dangerous impact on settlements that don't include a dump. A dump can't be located in a block with any Residential structures.</span></p>",
    "embassy": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 26 RP, 10 Lumber, 6 Luxuries, 4 Stone<br />" +
        "<strong>Construction</strong> Politics DC 24<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Special: Send Diplomatic Envoy</span></p>",
    "festival-hall-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 7 RP, 3 Lumber<br />" +
        "<strong>Construction</strong> Arts DC 18<br />" +
        "<strong>Upgrade To </strong>Theater<br />" +
        "<strong>Item Bonus</strong> +1 Repair Unrest using Arts</span></p>",
    "fishing-fleets-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> -; <strong >Cost</strong> 10 RP, 2 Lumber<br  /><strong >Construction</strong> Boating DC 20, Pier or Waterfront, Settlement must have a hex containing a large body of water within its influence<br  /><strong >Item Bonus</strong> +1 item bonus to Commodities: Food and Repair Unrest using Boating<br  /><strong >Effects</strong> A Fishing Fleet reduces the Consumption of its Settlement by one. A Settlement may normally have only one Fishing Fleet. If the Kingdom has Master Boating and the Settlement has both a Waterfront and a second hex containing a large body of water within its Influence, it may build a second Fishing fleet. If the Kingdom has Legendary Boating and the Settlement has both a Waterfront and a third hex containing a large body of water within its Influence, it may build a third Fishing fleet. An individual hex may only count towards one Settlement for the purpose of Fishing Fleets.</span></p><p></p>",
    "foundry": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 16 RP, 5 Lumber, 2 Ore, 3 Stone<br />" +
        "<strong>Construction</strong> Industry DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Establish Work Site (mine)<br />" +
        "<strong>Effects</strong> By processing ore in a foundry, your settlements grow more efficient at storing your kingdom's Commodities. Each foundry in your kingdom increases your maximum Ore Commodity capacity by 1. A foundry cannot share a block with a Residential structure.</span></p>",
    "garrison-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 28 RP, 6 Lumber, 3 Stone<br />" +
        "<strong>Construction</strong> Warfare DC 20<br />" +
        "<strong>Upgrade From </strong>Barracks<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Fortify Hex, Outfit Army or Train Army<br />" +
        "<strong>Effects</strong> A garrison helps outfit armies with new gear or trains them. When you build a garrison, reduce Unrest by 1.</span></p>",
    "general-store": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 8 RP, 1 Lumber<br />" +
        "<strong>Construction</strong> Trade DC 15<br />" +
        "<strong>Upgrade To</strong> Luxury Store, Marketplace<br />" +
        "<strong>Effects</strong> A settlement without a general store or marketplace reduces its effective level for the purposes of determining what items can be purchased there by 2.</span></p>",
    "gladiatorial-arena": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 58 RP, 10 Lumber, 30 Stone<br />" +
        "<strong>Construction</strong> Warfare DC 34<br />Upgrade From arena<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to Repair: Unrest using Warfare, to Event: Hire Adventurers<br />" +
        "<strong>Effects</strong> A gladiatorial arena allows a PC in the settlement to retrain combat-themed feats (at the GM’s discretion) more efficiently; doing so takes only 4 days rather than a week of downtime.</span></p>",
    "granary-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 12 RP, 2 Lumber<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Agriculture DC 15</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Item Bonus:</strong> +1 Item Bonus to Establish Farmland</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> Each granary in your kingdom increases your maximum Food Commodity capacity by 1.</span></p>",
    "guildhall": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 34 RP, 8 Lumber<br />" +
        "<strong>Construction</strong> Trade DC 20<br />" +
        "<strong>Upgrade From </strong>Trade Shop<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Economy skill checks associated with the guildhall's specific trade focus<br />" +
        "<strong>Effects</strong> When you build a guildhall, indicate what sort of organization (such as bakers, grocers, smiths, etc.) it serves as a headquarters for. While in a settlement with a guildhall, you gain a +1 item bonus to all related skill checks to Earn Income or to Repair.</span></p>",
    "herbalist": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 10 RP, 1 Lumber<br />" +
        "<strong>Construction</strong> Wilderness DC 15<br />" +
        "<strong>Upgrade To </strong>Hospital<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Defense</span></p>",
    "hospital": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 30 RP, 10 Lumber, 6 Stone<br />" +
        "<strong>Construction</strong> Defense DC 26<br />" +
        "<strong>Upgrade From </strong>Herbalist<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Repair Unrest using Defense<br />" +
        "<strong>Effects</strong> While in a settlement with a hospital, you gain a +2 item bonus to Medicine checks to Treat Wounds and Treat Wounds.</span></p>",
    "houses": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 3 RP, 1 Lumber<br />" +
        "<strong>Construction</strong> Industry DC 15<br />" +
        "<strong>Upgrade From </strong>Tenement<br />" +
        "<strong>Upgrade To</strong> Mansion, Orphanage<br />" +
        "<strong>Effects</strong> The first time you build houses each Kingdom turn, reduce Unrest by 1.</span></p>",
    "illicit-market": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 50 RP, 5 Lumber<br />" +
        "<strong>Construction</strong> Intrigue DC 22<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Luxuries<br />" +
        "<strong>Ruin</strong> +1 Crime<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level for the purposes of determining what items are readily available for sale in that settlement. This effect stacks up to three times.</span></p>",
    "inn-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 10 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Trade DC 15<br />" +
        "<strong>Item Bonus</strong> +1 Item bonus to Event: Hire Adventurers and Clear Hex using Exploration</span></p>",
    "jail": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 14 RP, 4 Lumber, 2 Ore, 4 Stone<br />" +
        "<strong>Construction</strong> Defense DC 16<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Intrigue<br />" +
        "<strong>Effects</strong> The first time you build a jail each a Kingdom turn, reduce Crime by 1.</span></p>",
    "keep": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 32 RP, 8 Lumber, 8 Stone<br />" +
        "<strong>Construction</strong> Defense DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Deploy Army, Garrison Army, or Train Army (see Appendix 3: Warfare)<br />" +
        "<strong>Effects</strong> The first time you build a keep each Kingdom turn, reduce Unrest by 1.</span></p>",
    "library-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 4 Lumber, 2 Stone<br />" +
        "<strong>Construction</strong> Scholarship DC 16<br />" +
        "<strong>Upgrade To </strong>Academy<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Fortune: Fame and Repair Unrest using Scholarship checks<br />" +
        "<strong>Effects</strong> While in a settlement with a library, you gain a +1 item bonus to Lore checks made to Recall Knowledge while Investigating, as well as to Researching checks, and to Decipher Writing checks.</span></p>",
    "lumberyard": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 16 RP, 5 Lumber, 1 Ore<br />" +
        "<strong>Construction</strong> Industry DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Establish Work Site (lumber camp)<br />" +
        "<strong>Effects</strong> Each lumberyard in your kingdom increases maximum Lumber Commodity capacity by 1. A lumberyard must be built in a lot next to a Water border, both to give the yard a source of power to run saws to process timber, but more importantly to facilitate the shipment of trees to the yard.</span></p>",
    "luxury-store": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 28 RP, 10 Lumber, 6 Luxuries<br />" +
        "<strong>Construction</strong> Trade DC 22<br />" +
        "<strong>Upgrade From </strong>General Store<br />" +
        "<strong>Upgrade To </strong>Magic Shop<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Special: Establish Trade Agreement<br />" +
        "<strong>Effects</strong> A luxury store must be built on a block that has either a mansion or a noble villa. Treat the settlement's level as one level higher than its actual level for determining what luxury-themed magic items (subject to GM approval) are readily available for sale in that settlement. This effect stacks up to three times and overlaps with other stores that function in this way for more specific categories of magic items.</span></p>",
    "magic-shop-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 44 RP, 8 Lumber, 6 Luxuries, 6 Stone<br />" +
        "<strong>Construction</strong> Magic DC 24<br />" +
        "<strong>Upgrade From </strong>Luxury Store<br />" +
        "<strong>Upgrade To </strong>Occult Shop<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Fortune: Fame<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level for the purposes of determining what magic items are readily available for sale in that settlement. This effect stacks up to three times and overlaps with other stores that function in this way for more specific categories of magic items.</span></p>",
    "magical-streetlamps": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 20 RP<br />" +
        "<strong>Construction</strong> Magic DC 20<br />" +
        "<strong>Effects</strong> Magical streetlamps provide nighttime illumination for an entire Urban Grid. When you build magical streetlamps, check the magical streetlamps checkbox on your Urban Grid. The first time you build magical streetlamps in a Kingdom turn, reduce Crime by 1.</span></p>",
    "mansion": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 10 RP, 6 Lumber, 6 Luxuries, 3 Stone<br />" +
        "<strong>Construction </strong>Industry DC 20<br />" +
        "<strong>Upgrade From </strong>Houses<br />" +
        "<strong>Upgrade To </strong>Noble Villa<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Boost: Culture</span></p>",
    "marketplace": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 48 RP, 4 Lumber</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Trade DC 19</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Upgrade From</strong> General Store</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Item Bonus</strong> +1 item bonus to Special: Establish Trade Agreement</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> A town without a general store or marketplace reduces its effective level for the purposes of determining what items can be purchased there by 2.</span></p>",
    "menagerie": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 26 RP, 14 Lumber, 10 Ore, 10 Stone<br />" +
        "<strong>Construction</strong> Wilderness DC 30<br />" +
        "<strong>Upgrade From </strong>Park<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Repair Unrest using Wilderness<br />" +
        "<strong>Effects</strong> A menagerie typically contains a selection of level 5 or lower animals. If your party captures a living creature of level 6 or higher and can transport the creature back to a settlement with a menagerie, you can add that creature to the menagerie as long as your kingdom level is at least 4 higher than the creature's level. Each time such a creature is added to a menagerie, gain 1 Fame or Infamy point (as appropriate) or reduce one Ruin of your choice by 1.<br />Only creatures with Intelligence modifiers of –4 or –5 are appropriate to place in a menagerie. A kingdom gains 1 Unrest at the start of a Kingdom turn for each sapient creature (anything with an Intelligence modifier of –3 or higher) on display in a menagerie.</span></p>",
    "military-academy": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 36 RP, 12 Lumber, 6 Ore, 10 Stone<br />" +
        "<strong>Construction</strong> Warfare DC 30<br />" +
        "<strong>Upgrade From </strong>Academy<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Special: Pledge of Fealty using Warfare, +2 item bonus to Train Army (see Appendix 3: Warfare)</span></p>",
    "mill": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 2 Lumber, 1 Stone<br />" +
        "<strong>Construction</strong> Industry DC 16<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Food<br />" +
        "<strong>Effects</strong> If a settlement includes at least one mill built on a lot adjacent to a Water border, the increased efficiency of these mills reduces the settlement's Consumption by 1 (to a minimum of 0).</span></p>",
    "mint": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 30 RP, 12 Lumber, 20 Ore, 16 Stone<br />" +
        "<strong>Construction</strong> Trade DC 34<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to Resource: Capital Investment, Bonus: Boost Economy, and to Repair Reputation (Crime)</span></p>",
    "monument-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 1 Stone<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Arts DC 18<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Item Bonus </strong>+1 Item Bonus to Fortune: Fame</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effect: </strong>The first time you build a monument each Kingdom turn, reduce Unrest by 1 and reduce one Ruin of your choice by 1.</span></p>",
    "museum": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 30 RP, 6 Lumber, 2 Stone<br />" +
        "<strong>Construction</strong> Exploration DC 20<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Arts<br />" +
        "<strong>Effects</strong> A magic item of level 6 or higher that has a particular import or bears significant historical or regional value (at the GM's discretion) can be donated to a museum. Each time such an item is donated, reduce Unrest by 1. If that item is later removed from display, increase Unrest by 1.</span></p>",
    "noble-villa": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 24 RP, 10 Lumber, 6 Luxuries, 8 Stone<br />" +
        "<strong>Construction</strong> Politics DC 19<br />" +
        "<strong>Upgrade From </strong>Mansion<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Boost: Culture and to Repair Unrest using Politics<br />" +
        "<strong>Effects</strong> The first time you build a noble villa each Kingdom turn, reduce Unrest by 2.</span></p>",
    "occult-shop-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 38 RP, 12 Lumber, 12 Luxuries, 6 Stone<br />" +
        "<strong>Construction</strong> Magic DC 32<br />" +
        "<strong>Upgrade From </strong>Magic Shop<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Fortune: Fame<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level for the purposes of determining what occult magic items are readily available for sale in that settlement. This effect stacks up to three times and overlaps with other stores that function in this way for more specific categories of magic items. While in a settlement with an occult shop, you gain a +2 item bonus to all checks made to Research esoteric subjects or to Recall Knowledge about the same.</span></p>",
    "opera-house": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 40 RP, 20 Lumber, 18 Luxuries, 16 Stone<br />" +
        "<strong>Construction</strong> Arts DC 34<br />" +
        "<strong>Upgrade From </strong>Theater<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to Repair: Unrest and Fortune: Fame using Arts<br />" +
        "<strong>Effects</strong> The first time you build an opera house each Kingdom turn, reduce Unrest by 4. While in a settlement with an opera house, you gain a +3 item bonus to Performance checks made to Earn Income.</span></p>",
    "orphanage": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Industry DC 16<br />" +
        "<strong>Upgrade From </strong>Houses<br />" +
        "<strong>Effects</strong> The first time you build an orphanage each Kingdom turn, reduce Unrest by 1.</span></p>",
    "palace-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 108 RP, 20 Lumber, 12 Luxuries, 15 Ore, 20 Stone<br />" +
        "<strong>Construction</strong> Defense, Industry, Magic, or Statecraft DC 34<br />" +
        "<strong>Upgrade From</strong> Castle<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to New Leadership, Special: Pledge of Fealty, and Special: Send Diplomatic Envoy, Resource: Manage Trade Agreements, Special: Relocate Capital, and +3 item bonus to Garrison Army, Recover Army, or Recruit Army<br />" +
        "<strong>Effects</strong> A palace can only be built in your capital. The first time you build a palace, reduce Unrest by 10.<br />If you Relocate your Capital, a palace left behind in that capital instead functions as a noble villa that takes up 4 lots. (If you represent this by placing two noble villas in these lots, make sure to note that they constitute a single building and aren't two separate structures.) <br />A palace in a capital allows PC leaders to take 3 Leadership activities during the Activity phase of a Kingdom turn rather than just 2. In addition, once your kingdom has a palace, a PC in the Ruler leadership role gains a +3 item bonus to checks made to resolve Leadership activities.</span></p><p>A Settlement with a Palace gains two Settlement Actions per Turn and increases the limit on Civic Activities per Turn in that Settlement from one to three. </p><p>If a Leader uses a Build Structure activity in the Settlement with the Palace on their Turn, the Build Structure activity may instead be used to build a Structure in any other Settlement, ignoring the other Settlement's limit on Civic Activities per Turn. This build instead counts against the Palace's Settlement's limit on Civic Activities per Turn, and the Palace's Settlement's Item Bonus is used for the roll. </p><p>If a Leader uses Build a Structure to build in another settlement on their Turn and two Build Structure activities are taken within the Palace's Settlement that Turn, at least one of the two must be used to construct a Structure with the Infrastructure trait. </p><p>If three Build Structure activities are taken within the Palace's Settlement in a Turn (whether using the Settlement's actions or a Leader's action), at least one of the three must be used to construct a Structure with the Infrastructure trait.</p><p>If the Settlement has reached Town size, it produces one Resource Die per Turn. If it has reached City size, this increases to two RD per Turn. If it has reached Metropolis size, this increases to four RD per Turn. These Resource Dice are in addition to the one Resource Die a City or Metropolis generates by itself.</p><p>Only the Kingdom's Capital may build or have a Palace. If a non-Capital Settlement somehow has a Palace, replace the Palace with a Castle (not two Noble Villas as specified in the text of the Palace Structure). If the Kingdom later uses Special: Relocate Capital to move the Capital to this Settlement, replace the Castle in this Settlement with a Palace.</p><p></p>",
    "park": "<hr />\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 5 RP<br />" +
        "<strong>Construction</strong> Wilderness DC 18<br />" +
        "<strong>Upgrade To </strong>Menageie<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Wilderness checks<br />" +
        "<strong>Effects</strong> The first time you build a park each Kingdom turn, reduce Unrest by 1.</span></p>",
    "paved-streets": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 12 RP, 6 Stone<br />" +
        "<strong>Construction</strong> Industry DC 19<br />" +
        "<strong>Effects</strong> It takes a character only 5 minutes to move from one lot to an adjacent lot in an Urban Grid when moving on paved streets. When you build paved streets, check the paved streets checkbox on your Urban Grid.</span></p>",
    "pier-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 16 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Boating DC 18<br />" +
        "<strong>Upgrade To </strong>Waterfront<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Food<br />" +
        "<strong>Effects</strong> A pier must be built in a lot next to a Water border. </span><span >A Settlement with at least one Pier reduces its Consumption by one.</span></p>",
    "printing-house": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 48 RP, 14 Lumber, 12 Luxuries<br />" +
        "<strong>Construction</strong> Industry DC 27<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Boost: Culture and Repair Unrest<br />" +
        "<strong>Effects</strong> A PC in a settlement with a printing house gains a +2 item bonus to checks to Gather Information or to Research any topic in a library or similar structure.</span></p>",
    "rubble": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> <br />" +
        "<strong>Effects</strong> Rubble is created accidentally, such as from a result of certain kingdom events or failed Demolish activity. You cannot build in a lot with rubble; it must be removed via a successful Demolish activity.</span></p>",
    "sacred-grove": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 36 RP<br />" +
        "<strong>Construction</strong> Wilderness DC 20<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Folklore<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level for the purposes of determining what primal magic items are readily available for sale in that settlement. This effect stacks up to three times.</span></p>",
    "secure-warehouse": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 24 RP, 6 Lumber, 4 Ore, 6 Stone<br />" +
        "<strong>Construction</strong> Industry DC 22<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Luxuries<br />" +
        "<strong>Effects</strong> Each secure warehouse in your kingdom increases your maximum Luxuries Commodity capacity by 1.</span></p>",
    "sewer-system": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 24 RP, 8 Lumber, 8 Stone<br />" +
        "<strong>Construction</strong> Engineering DC 23<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Luxuries<br />" +
        "<strong>Effects</strong> A sewer system reduces the settlement's Consumption by 1. Having a sewer system can also affect certain kingdom events. When you build a sewer system, check the sewer system checkbox on its Urban Grid. (For metropolises, this infrastructure automatically applies to all of its Urban Grids.)</span></p>",
    "shrine": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 8 RP, 2 Lumber, 1 Stone<br />" +
        "<strong>Construction</strong> Folklore DC 15<br />" +
        "<strong>Upgrade To </strong>Temple<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair: Unrest using Folklore<br />" +
        "<strong>Effects</strong> Treat the settlement's level as one level higher than its actual level when determining what divine magic items are readily available for sale in that settlement. This effect stacks up to three times but does not stack with the same effect granted by temples or cathedrals.</span></p>",
    "smithy-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 8 RP, 2 Lumber, 1 Ore, 1 Stone<br />" +
        "<strong>Construction</strong> Industry DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Resource: Sell Commodities, +1 item bonus to Outfit Army, +1 item bonus to Clear Hex using Engineering<br />" +
        "<strong>Effects</strong> While in a settlement with a smithy, you gain a +1 item bonus to Craft checks made to work with metal.</span></p>",
    "specialized-artisan": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 10 RP, 4 Lumber, 1 Luxuries<br />" +
        "<strong>Construction</strong> Trade DC 19<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Luxuries<br />" +
        "<strong>Effects</strong> While in a settlement with a specialized artisan, you gain a +1 item bonus to Craft checks made to craft specialized goods like jewelry.</span></p>",
    "stable": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 10 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Wilderness DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Special: Establish Trade Agreement</span></p>",
    "stockyard": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 20 RP, 4 Lumber<br />" +
        "<strong>Construction</strong> Industry DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Food<br />" +
        "<strong>Effects</strong> A settlement with at least one stockyard reduces its Consumption by 1.</span></p>",
    "stonemason": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 16 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Industry DC 18<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Establish Work Site (quarry).<br />" +
        "<strong>Effects</strong> Each stonemason in your kingdom increases your maximum Stone Commodity capacity by 1.</span></p>",
    "tannery": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 6 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Industry DC 18<br />" +
        "<strong>Item Bonus</strong> +1 to Resource: Sell Commodities<br />" +
        "<strong>Effects</strong> A tannery cannot share a block with any Residential structure except tenements.</span></p>",
    "tavern-dive-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 12 RP, 1 Lumber<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Trade DC 15<br /></span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Upgrade To</strong> Tavern, Popular</span></p>\n<p>" +
        "<strong>Item Bonus</strong>:<strong> </strong>+1 Item Bonus to Clear Hex using Exploration</p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> The first time you build a dive tavern in a Kingdom turn, reduce Unrest by 1 but increase Crime by 1.</span></p>",
    "tavern-luxury-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 48 RP, 10 Lumber, 8 Luxuries, 8 Stone<br />" +
        "<strong>Construction</strong> Trade DC 26<br />" +
        "<strong>Upgrade From </strong>Tavern, Popular<br />" +
        "<strong>Upgrade To </strong>Tavern, World-Class<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Event: Hire Adventurers, Reconnoiter Hex, and to Repair Unrest using Trade<br />" +
        "<strong>Effects</strong> The first time you build a luxury tavern in a Kingdom turn, reduce Unrest by 1d4+1. If attempt a Performance check to Earn Income in a settlement with a luxury tavern, you gain a +2 item bonus to the check. All checks made to Gather Information in a settlement with at least one luxury tavern gain a +2 item bonus.</span></p>",
    "tavern-popular-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 24 RP, 6 Lumber, 2 Stone<br />" +
        "<strong>Construction</strong> Trade DC 18<br />" +
        "<strong>Upgrade From </strong>Tavern, Dive<br />" +
        "<strong>Upgrade To </strong>Tavern, Luxury<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Event: Hire Adventurers, Reconnoiter Hex, and to Repair Unrest using Trade<br />" +
        "<strong>Effects</strong> The first time you build a popular tavern in a Kingdom turn, reduce Unrest by 2. If you attempt a Performance check to Earn Income in a settlement with a popular tavern, you gain a +1 item bonus to the check. All checks made to Gather Information in a settlement with at least one popular tavern gain a +1 item bonus.</span></p>",
    "tavern-world-class-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 64 RP, 18 Lumber, 15 Luxuries, 15 Stone<br />" +
        "<strong>Construction</strong> Trade DC 34<br />" +
        "<strong>Upgrade From </strong>Tavern, Luxury<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to Event: Hire Adventurers, to Repair Unrest using Trade, Reconnoiter Hex, and to Repair Reputation (Strife)<br />" +
        "<strong>Effects</strong> The first time you build a world-class tavern in a Kingdom turn, reduce Unrest by 2d4. If you attempt a Performance check to Earn Income in a settlement with a world-class tavern, you gain a +3 item bonus to the check. All checks made to Gather Information in a settlement with a world-class tavern gain a +3 item bonus.</span></p>",
    "temple": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 32 RP, 6 Lumber, 6 Stone<br />" +
        "<strong>Construction</strong> Folklore DC 23<br />" +
        "<strong>Upgrade From </strong>Shrine<br />" +
        "<strong>Upgrade To </strong>Cathedral<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair: Unrest using Folklore<br />" +
        "<strong>Effects</strong> The first time you build a temple each Kingdom turn, reduce Unrest by 2. Treat the settlement's level as one level higher than its actual level for the purposes of determining what divine magic items are readily available for sale in that settlement. This effect stacks up to three times but does not stack with the same effect granted by shrines or cathedrals.</span></p>",
    "tenement": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 1 RP, 1 Lumber<br />" +
        "<strong>Construction</strong> Industry DC 14<br />" +
        "<strong>Upgrade To </strong>Houses<br />" +
        "<strong>Ruin</strong> +1 to a Ruin of your choice<br />" +
        "<strong>Effects</strong> The first time you build tenements each Kingdom turn, reduce Unrest by 1.</span></p>",
    "theater": "<hr />\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 24 RP, 8 Lumber, 3 Stone<br />" +
        "<strong>Construction</strong> Arts DC 26<br />" +
        "<strong>Upgrade From </strong>Festival Hall<br />" +
        "<strong>Upgrade To</strong> Opera House<br />" +
        "<strong>Item Bonus</strong> +2 item bonus to Repair: Unrest using Arts<br />" +
        "<strong>Effects</strong> The first time you build a theater each Kingdom turn, reduce Unrest by 1. While in a settlement with a theater, you gain a +2 item bonus to Performance checks made to Earn Income.</span></p>",
    "thieves-guild": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 25 RP, 4 Lumber<br />" +
        "<strong>Construction</strong> Intrigue DC 20<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Repair Unrest using Intrigue<br />" +
        "<strong>Ruin</strong> +1 Crime<br />" +
        "<strong>Effects</strong> While in a settlement with a thieves' guild, you gain a +1 item bonus to Create Forgeries.</span></p>",
    "town-hall-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 2; <strong>Cost</strong> 22 RP, 4 Lumber, 4 Stone<br /></span></p><p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Defense, Industry, Magic, or Statecraft DC 16</span></p><p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Item Bonus</strong> +1 Resource: Resource: Manage Trade Agreements</span></p><p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Upgrade To</strong> Castle</span></p><p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> The first time you build a town hall each Kingdom turn, reduce Unrest by 1. A town hall in a capital allows PC leaders to take 3 Leadership activities during the Activity phase of a Kingdom turn rather than just 2.</span></p><p>A Settlement with a Town Hall gains one Settlement action per Turn and increases the limit on Civic Activities per Turn in that Settlement from one to two.</p><p>If two Build Structure activities are taken within the Settlement in a Turn (whether using the Settlement's actions or a Leader's action), at least one of the two must be used to build a Structure with the Infrastructure Trait. </p><p>If the Settlement has reached Town size, it produces one Resource Die per Turn.</p><p></p>",
    "trade-shop": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 10 RP, 2 Lumber<br />" +
        "<strong>Construction</strong> Trade DC 18<br />" +
        "<strong>Upgrade To</strong> Guildhall<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Purchase<br />" +
        "<strong>Effects</strong> When you build a trade shop, indicate the kind of shop it is, such as a bakery, carpenter, tailor, and so on. While in a settlement with a trade shop, you gain a +1 item bonus to all associated Crafting checks.</span></p>",
    "university": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 78 RP, 18 Lumber, 18 Luxuries, 18 Stone<br />" +
        "<strong>Construction</strong> Scholarship DC 34<br />" +
        "<strong>Upgrade From </strong>Academy<br />" +
        "<strong>Item Bonus</strong> +3 item bonus to Fortune: Fame<br />" +
        "<strong>Effects</strong> While in a settlement with a university, you gain a +3 item bonus to Lore checks made to Recall Knowledge while Investigating, to Research checks (Gamemastery Guide 154), and to Decipher Writing.</span></p>",
    "wall-stone": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 4 RP, 8 Stone<br />" +
        "<strong>Construction</strong> Defense DC 20<br />" +
        "<strong>Upgrade From </strong>Wall, Wooden<br />" +
        "<strong>Effects</strong> A stone wall is built along the border of your settlement. The first time you build a stone wall in each settlement, reduce Unrest by 1. When you build a stone wall, choose a border on your Urban Grid and check the appropriate checkbox; if you're upgrading from a wooden wall, uncheck that box.</span></p>",
    "wall-wooden": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> —; <strong>Cost</strong> 2 RP, 4 Lumber<br />" +
        "<strong>Construction</strong> Defense DC 15<br />" +
        "<strong>Upgrade To </strong>Wall, Stone<br />" +
        "<strong>Effects</strong> A wooden wall is built along the border of your settlement. The first time you build a wooden wall in each settlement, reduce Unrest by 1. When you build a wooden wall, choose a border on your Urban Grid and check the appropriate checkbox.</span></p>",
    "watchtower": "<hr />\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 12 RP, 4 Lumber</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Defense DC 18</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Item Bonus</strong> +1 item bonus to checks to resolve events affecting the settlement.</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\"></span><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> The first time you build a watchtower each Kingdom turn, decrease Unrest by 1.</span></p>",
    "watchtower-stone": "<hr />\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 1; <strong>Cost</strong> 12 RP, 4 Stone</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Construction</strong> Defense DC 18</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Item Bonus</strong> +1 item bonus to checks to resolve events affecting the settlement.</span></p>\n<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\"></span><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Effects</strong> The first time you build a watchtower each Kingdom turn, decrease Unrest by 1.</span></p>",
    "waterfront-vk": "<p><span id=\"ctl00_RadDrawer1_Content_MainContent_DetailedOutput\">" +
        "<strong>Lots</strong> 4; <strong>Cost</strong> 90 RP, 10 Lumber<br />" +
        "<strong>Construction</strong> Boating DC 24<br />" +
        "<strong>Upgrade From </strong>Pier<br />" +
        "<strong>Item Bonus</strong> +1 item bonus to Commodities: Food, and to Special: Establish Trade Agreement and Repair Unrest using Boating<br />" +
        "<strong>Effects</strong> A waterfront must be constructed next to a Water Border. A settlement with at least 1 waterfront increases its effective level by 1 for the purposes of determining what level of items can be purchased in that settlement; this bonus stacks with similar bonuses in the settlement. </span><span >A Settlement with at least one Waterfront reduces its Consumption by two. This reduction does not stack with reduced Consumption from having a Pier.</span></p>"
}
fixBuildingsMacro();

