/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />
type BaseActivity = {
    id: ActivityID;
    title: string;
}
const _activities : BaseActivity[] = [
    /*
     * Bonus (All)
     */
    {
        "id": "my-boost-stability",
        "title": "Bonus: Boost Stability [Economy, Loyalty] ",
    },
    {
        "title": "Bonus: Boost Culture [Stability, Loyalty]",
        "id": "my-boost-culture",
    },
    {
        "id": "my-boost-economy",
        "title": "Bonus: Boost Economy [Culture, Stability]",
    },
    {
        "id": "my-boost-loyalty",
        "title": "Bonus: Boost Loyalty [Culture, Economy]",
    },
    {
        "id": "my-focused-attention-vk",
        "title": "Bonus: Focused Attention",
    },

    /*
     * Bonus (Events)
     */
    {
        "id": "my-hire-adventurers",
        "title": "Event: Hire Adventurers",
    },

    /*
     * Commodities
     */
    {
        "id": "my-craft-luxuries",
        "title": "Commodities: Luxuries",
    },
    {
        "title": "Commodities: Food",
        "id": "my-gather-livestock",
    },
    {
        "id": "my-purchase-commodities",
        "title": "Commodities: Purchase",
    },

    /*
     * Fortune
     */
    {
        "id": "my-create-a-masterpiece",
        "title": "Fortune: Fame",
    },

    /*
     * Resources
     */
    {
        "id": "my-capital-investment",
        "title": "Resource: Capital Investment [Bank]",
    },
    {
        "title": "Resource: Sell Commodities",
        "id": "my-trade-commodities",
    },
    {
        "id": "my-manage-trade-agreements",
        "title": "Resource: Manage Trade Agreements",
    },

    /*
     * Special Activities
     */
    {
        "id": "my-establish-trade-agreement",
        "title": "Special (Kingdom): Establish Trade Agreement",
    },
    {
        "id": "my-pledge-of-fealty",
        "title": "Special (Kingdom): Pledge of Fealty",
    },
    {
        "id": "my-recruit-army",
        "title": "Special (Kingdom): Recruit Army",
    },
    {
        "id": "my-relocate-capital",
        "title": "Special (Kingdom): Relocate Capital",
    },
    {
        "id": "my-send-diplomatic-envoy",
        "title": "Special (Kingdom): Send Diplomatic Envoy",
    },
    {
        "id": "my-tap-treasury",
        "title": "Special (Kingdom): Tap Treasury",
    },

    /*
     * Unrest
     */
    {
        "id": "my-quell-unrest",
        "title": "Repair Unrest",
    },
    /*
     * Regional
     */
    {
        "title": "Reconnoiter Hex",
        "id": "my-reconnoiter-hex",
    },

    /*
     * Players Benefit
     */
    {
        "id": "my-get-discount",
        "title": "Special (Players): Discount [Market Place]",

    },
    {
        "id": "my-learn-from-others",
        "title": "Special (Players): Learn from other Adventurers [Tavern]",
    },
    {
        "id": "my-produce-alchemy",
        "title": "Special (Players): Alchemical Items [Alchemical Laboratory]",
    },
    {
        "id": "my-produce-snares",
        "title": "Special (Players): Snares [Barracks]",
    },
    {
        "id": "my-produce-arcane-scrolls",
        "title": "Special (Players): Arcane & Occult Scrolls [Arcanist Tower]",
    },
    {
        "id": "my-produce-divine-scrolls",
        "title": "Special (Players): Divine Scrolls [Shrine]",
    },
    {
        "id": "my-produce-talismans",
        "title": "Special (Players): Talismans and Primal Scrolls [Sacred Grove]",
    },
    {
        "id": "my-academical-research",
        "title": "Special (Players): Research Recipes & Spells [Library]",
    },
    {
        "id": "my-graft-research",
        "title": "Special (Players): Research Grafts [Herbalist]",
    },
    {
        "id": "my-tattoo-research",
        "title": "Special (Players): Research Tattoos [Specialized Artisan]",
    },
    {
        "id": "my-divine-donations",
        "title": "Special (Players): Divine Donations [Shrine]",
    },
    {
        "id": "my-leaders-feast",
        "title": "Special (Players): Leaders Feast (HP) [Festival Hall]",
    },
    {
        "id": "my-public-feast",
        "title": "Special (Players): Public Feast (Saving Throw) [Park]",
    },
];
const KingmakerToolsActivities = {
    getActivities: (): BaseActivity[] => _activities,
    getName: (id: ActivityID) => _activities.filter(a => a.id === id)[0].title
}
