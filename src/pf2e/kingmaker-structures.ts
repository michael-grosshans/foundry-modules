/// <reference path="./foundry.d.ts" />
/// <reference path="./kingmaker-tools.d.ts" />
const isStructureActor = (actor: BaseActor): actor is StructureActor => actor.flags['pf2e-kingmaker-tools'] && actor.flags['pf2e-kingmaker-tools']['structureData']
const KingmakerToolsStructures = {
    getStructureActors: (): StructureActor[] => game.actors.filter(isStructureActor),
    translate: (key: string): string => {
        const parts = key.split(".");
        if (parts.length !== 3 && parts[0] !== 'structures') {
            return KingmakerTools.getDisplayValue(key);
        }
        return KingmakerToolsStructures._translations[parts[1]][parts[2]];
    },
    _translations: (
        {
            "academy": {
                "name": "Academy",
                "notes": "While in a settlement with an Academy, you gain a +2 item bonus to Lore checks made to Recall Knowledge while Investigate, to all checks made while Researching, and to Decipher Writing."
            },
            "alchemy-laboratory": {
                "name": "Alchemy Laboratory",
                "notes": "Checks attempted to Identify Alchemy in any settlement with at least one alchemy laboratory gain a +1 item bonus."
            },
            "arcanists-tower": {
                "name": "Arcanist's Tower",
                "notes": "While in a settlement with an arcanist's tower, you gain a +1 item bonus to checks made to Borrow an Arcane Spell or Learn a Spell."
            },
            "arena": {
                "name": "Arena",
                "notes": "An arena lets you to retrain combat-themed feats more efficiently while in the settlement; doing so takes only 5 days rather than a week of downtime."
            },
            "bank-vk": {
                "name": "Bank (V&K)"
            },
            "bank": {
                "name": "Bank"
            },
            "barracks": {
                "name": "Barracks"
            },
            "brewery": {
                "name": "Brewery"
            },
            "bridge-stone": {
                "name": "Bridge, Stone"
            },
            "bridge": {
                "name": "Bridge"
            },
            "castle-vk": {
                "name": "Castle (V&K)"
            },
            "castle": {
                "name": "Castle"
            },
            "cathedral": {
                "name": "Cathedral",
                "notes": "While in a settlement with a cathedral, you gain a +3 item bonus to Lore and Religion checks made to Recall Knowledge while Investigating, and to all faith-themed checks made while Researching."
            },
            "cemetery": {
                "name": "Cemetery"
            },
            "construction-yard-vk": {
                "name": "Construction Yard (V&K)"
            },
            "construction-yard": {
                "name": "Construction Yard"
            },
            "dump": {
                "name": "Dump"
            },
            "embassy": {
                "name": "Embassy"
            },
            "festival-hall-vk": {
                "name": "Festival Hall (V&K)"
            },
            "festival-hall": {
                "name": "Festival Hall"
            },
            "fishing-fleets-vk": {
                "name": "Fishing Fleets (V&K)"
            },
            "foundry": {
                "name": "Foundry"
            },
            "garrison-vk": {
                "name": "Garrison (V&K)"
            },
            "garrison": {
                "name": "Garrison"
            },
            "general-store": {
                "name": "General Store"
            },
            "gladiatorial-arena": {
                "name": "Gladiatorial Arena",
                "notes": "A gladiatorial arena allows a PC in the settlement to retrain combat-themed feats (at the GM's discretion) more efficiently; doing so takes only 4 days rather than a week of downtime."
            },
            "granary-vk": {
                "name": "Granary (V&K)"
            },
            "granary": {
                "name": "Granary"
            },
            "guildhall": {
                "name": "Guildhall",
                "notes": "While in a settlement with a guildhall, you gain a +1 item bonus to all related skill checks to Earn Income or to Repair."
            },
            "herbalist": {
                "name": "Herbalist"
            },
            "hospital": {
                "name": "Hospital",
                "notes": "While in a settlement with a hospital, you gain a +2 item bonus to Medicine checks to Treat Disease and Treat Wounds."
            },
            "houses": {
                "name": "Houses"
            },
            "illicit-market": {
                "name": "Illicit Market"
            },
            "inn-vk": {
                "name": "Inn (V&K)"
            },
            "inn": {
                "name": "Inn"
            },
            "jail": {
                "name": "Jail"
            },
            "keep": {
                "name": "Keep"
            },
            "library-vk": {
                "name": "Library (V&K)",
                "notes": "While in a settlement with a library, you gain a +1 item bonus to Lore checks made to Recall Knowledge while Investigating, as well as to Researching checks, and to Decipher Writing checks."
            },
            "library": {
                "name": "Library",
                "notes": "While in a settlement with a library, you gain a +1 item bonus to Lore checks made to Recall Knowledge while Investigating, as well as to Researching checks, and to Decipher Writing checks."
            },
            "lumberyard": {
                "name": "Lumberyard"
            },
            "luxury-store": {
                "name": "Luxury Store"
            },
            "magic-shop-vk": {
                "name": "Magic Shop (V&K)"
            },
            "magic-shop": {
                "name": "Magic Shop"
            },
            "magical-streetlamps": {
                "name": "Magical Streetlamps"
            },
            "mansion": {
                "name": "Mansion"
            },
            "marketplace": {
                "name": "Marketplace"
            },
            "menagerie": {
                "name": "Menagerie",
                "notes": "A menagerie typically contains a selection of level 5 or lower animals. If your party captures a living creature of level 6 or higher and can transport the creature back to a settlement with a menagerie, you can add that creature to the menagerie as long as your kingdom level is at least 4 higher than the creature's level. Each time such a creature is added to a menagerie, gain 1 Fame or Infamy point (as appropriate) or reduce one Ruin of your choice by 1. Only creatures with Intelligence modifiers of –4 or –5 are appropriate to place in a menagerie. A kingdom gains 1 Unrest at the start of a Kingdom turn for each sapient creature (anything with an Intelligence modifier of –3 or higher) on display in a menagerie."
            },
            "military-academy": {
                "name": "Military Academy"
            },
            "mill": {
                "name": "Mill"
            },
            "mint": {
                "name": "Mint"
            },
            "monument-vk": {
                "name": "Monument (V&K)"
            },
            "monument": {
                "name": "Monument"
            },
            "museum": {
                "name": "Museum",
                "notes": "A magic item of level 6 or higher that has a particular import or bears significant historical or regional value (at the GM's discretion) can be donated to a museum. Each time such an item is donated, reduce Unrest by 1. If that item is later removed from display, increase Unrest by 1."
            },
            "noble-villa": {
                "name": "Noble Villa"
            },
            "occult-shop-vk": {
                "name": "Occult Shop (V&K)",
                "notes": "While in a settlement with an occult shop, you gain a +2 item bonus to all checks made to Research esoteric subjects or to Recall Knowledge about the same."
            },
            "occult-shop": {
                "name": "Occult Shop",
                "notes": "While in a settlement with an occult shop, you gain a +2 item bonus to all checks made to Research esoteric subjects or to Recall Knowledge about the same."
            },
            "opera-house": {
                "name": "Opera House",
                "notes": "While in a settlement with an opera house, you gain a +3 item bonus to Performance checks made to Earn Income."
            },
            "orphanage": {
                "name": "Orphanage"
            },
            "palace-vk": {
                "name": "Palace (V&K)"
            },
            "palace": {
                "name": "Palace"
            },
            "park": {
                "name": "Park"
            },
            "paved-streets": {
                "name": "Paved Streets"
            },
            "pier-vk": {
                "name": "Pier (V&K)"
            },
            "pier": {
                "name": "Pier"
            },
            "printing-house": {
                "name": "Printing House",
                "notes": "A PC in a settlement with a printing house gains a +2 item bonus to checks to Gather Information or to Research any topic in a library or similar structure."
            },
            "rubble": {
                "name": "Rubble"
            },
            "sacred-grove": {
                "name": "Sacred Grove"
            },
            "secure-warehouse": {
                "name": "Secure Warehouse"
            },
            "sewer-system": {
                "name": "Sewer System"
            },
            "shrine": {
                "name": "Shrine"
            },
            "smithy-vk": {
                "name": "Smithy (V&K)",
                "notes": "While in a settlement with a smithy, you gain a +1 item bonus to Craft checks made to work with metal."
            },
            "smithy": {
                "name": "Smithy",
                "notes": "While in a settlement with a smithy, you gain a +1 item bonus to Craft checks made to work with metal."
            },
            "specialized-artisan": {
                "name": "Specialized Artisan",
                "notes": "While in a settlement with a specialized artisan, you gain a +1 item bonus to Craft checks made to craft specialized goods like jewelry."
            },
            "stable": {
                "name": "Stable"
            },
            "stockyard": {
                "name": "Stockyard"
            },
            "stonemason": {
                "name": "Stonemason"
            },
            "tannery": {
                "name": "Tannery"
            },
            "tavern-dive-vk": {
                "name": "Tavern, Dive (V&K)"
            },
            "tavern-dive": {
                "name": "Tavern, Dive"
            },
            "tavern-luxury-vk": {
                "name": "Tavern, Luxury (V&K)",
                "notes": "If attempt a Performance check to Earn Income in a settlement with a luxury tavern, you gain a +2 item bonus to the check. All checks made to Gather Information in a settlement with at least one luxury tavern gain a +2 item bonus."
            },
            "tavern-luxury": {
                "name": "Tavern, Luxury",
                "notes": "If attempt a Performance check to Earn Income in a settlement with a luxury tavern, you gain a +2 item bonus to the check. All checks made to Gather Information in a settlement with at least one luxury tavern gain a +2 item bonus."
            },
            "tavern-popular-vk": {
                "name": "Tavern, Popular (V&K)",
                "notes": "If you attempt a Performance check to Earn Income in a settlement with a popular tavern, you gain a +1 item bonus to the check. All checks made to Gather Information in a settlement with at least one popular tavern gain a +1 item bonus."
            },
            "tavern-popular": {
                "name": "Tavern, Popular",
                "notes": "If you attempt a Performance check to Earn Income in a settlement with a popular tavern, you gain a +1 item bonus to the check. All checks made to Gather Information in a settlement with at least one popular tavern gain a +1 item bonus."
            },
            "tavern-world-class-vk": {
                "name": "Tavern, World-Class (V&K)",
                "notes": "If you attempt a Performance check to Earn Income in a settlement with a world-class tavern, you gain a +3 item bonus to the check. All checks made to Gather Information in a settlement with a world-class tavern gain a +3 item bonus."
            },
            "tavern-world-class": {
                "name": "Tavern, World-Class",
                "notes": "If you attempt a Performance check to Earn Income in a settlement with a world-class tavern, you gain a +3 item bonus to the check. All checks made to Gather Information in a settlement with a world-class tavern gain a +3 item bonus."
            },
            "temple": {
                "name": "Temple"
            },
            "tenement": {
                "name": "Tenement"
            },
            "theater": {
                "name": "Theater",
                "notes": "While in a settlement with a theater, you gain a +2 item bonus to Performance checks made to Earn Income."
            },
            "thieves-guild": {
                "name": "Thieves' Guild",
                "notes": "While in a settlement with a thieves' guild, you gain a +1 item bonus to Create Forgeries."
            },
            "town-hall-vk": {
                "name": "Town Hall (V&K)"
            },
            "trade-shop": {
                "name": "Trade Shop",
                "notes": "When you build a trade shop, indicate the kind of shop it is, such as a bakery, carpenter, tailor, and so on. While in a settlement with a trade shop, you gain a +1 item bonus to all associated Crafting checks."
            },
            "university": {
                "name": "University",
                "notes": "While in a settlement with a university, you gain a +3 item bonus to Lore checks made to Recall Knowledge while Investigating, to Research checks (Gamemastery Guide 154), and to Decipher Writing."
            },
            "wall-stone": {
                "name": "Wall, Stone"
            },
            "wall-wooden": {
                "name": "Wall, Wooden"
            },
            "watchtower-stone": {
                "name": "Watchtower, Stone"
            },
            "watchtower": {
                "name": "Watchtower"
            },
            "waterfront-vk": {
                "name": "Waterfront (V&K)"
            },
            "waterfront": {
                "name": "Waterfront"
            }
        } as Record<string, Record<string, string>>),
    getStructureData: (): Structure[] => [
        {
            "id": "academy",
            "name": "structures.academy.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "my-create-a-masterpiece"
                }
            ],
            "notes": "structures.academy.notes",
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": true,
            "level": 10,
            "upgradeFrom": [
                "library",
                "library-vk"
            ],
            "construction": {
                "skills": [
                    {
                        "skill": "scholarship",
                    }
                ],
                "dc": 27,
                "rp": 52,
                "lumber": 12,
                "luxuries": 6,
                "stone": 12
            },
            "lots": 2
        },
        {
            "id": "alchemy-laboratory",
            "name": "structures.alchemy-laboratory.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "demolish"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "alchemical",
                    "maximumStacks": 3
                }
            ],
            "notes": "structures.alchemy-laboratory.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "level": 3,
            "construction": {
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "rp": 18,
                "ore": 2,
                "stone": 5,
                "dc": 16
            },
            "lots": 1
        },
        {
            "id": "arcanists-tower",
            "name": "structures.arcanists-tower.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "magic",
                    "activity": "my-quell-unrest"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "arcane",
                    "maximumStacks": 3
                }
            ],
            "notes": "structures.arcanists-tower.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "level": 5,
            "construction": {
                "skills": [
                    {
                        "skill": "magic",
                    }
                ],
                "rp": 30,
                "stone": 6,
                "dc": 20
            },
            "lots": 1
        },
        {
            "id": "arena",
            "name": "structures.arena.name",
            "skillBonusRules": [
                {
                    "value": 2,
                    "skill": "warfare",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.arena.notes",
            "traits": [
                "edifice",
                "yard"
            ],
            "affectsDowntime": true,
            "level": 9,
            "construction": {
                "skills": [
                    {
                        "skill": "warfare",
                    }
                ],
                "dc": 26,
                "rp": 40,
                "lumber": 6,
                "stone": 12
            },
            "lots": 4
        },
        {
            "id": "bank-vk",
            "name": "structures.bank-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-tap-treasury"
                },
                {
                    "value": 1,
                    "activity": "my-capital-investment"
                },
                {
                    "value": 1,
                    "activity": "my-boost-economy"
                }
            ],
            "enableCapitalInvestment": true,
            "traits": [
                "building"
            ],
            "level": 5,
            "construction": {
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 20,
                "rp": 28,
                "ore": 4,
                "stone": 6
            },
            "lots": 1
        },
        {
            "id": "bank",
            "name": "structures.bank.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-tap-treasury"
                }
            ],
            "enableCapitalInvestment": true,
            "traits": [
                "building"
            ],
            "level": 5,
            "construction": {
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 20,
                "rp": 28,
                "ore": 4,
                "stone": 6
            },
            "lots": 1
        },
        {
            "id": "barracks",
            "name": "structures.barracks.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "garrison-army"
                },
                {
                    "value": 1,
                    "activity": "recover-army-damaged"
                },
                {
                    "value": 1,
                    "activity": "recover-army-defeated"
                },
                {
                    "value": 1,
                    "activity": "recover-army-lost"
                },
                {
                    "value": 1,
                    "activity": "recover-army-mired-pinned"
                },
                {
                    "value": 1,
                    "activity": "recover-army-shaken"
                },
                {
                    "value": 1,
                    "activity": "recover-army-weary"
                },
                {
                    "value": 1,
                    "activity": "my-recruit-army"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1",
                "moreThanOncePerTurn": true
            },
            "level": 3,
            "construction": {
                "skills": [
                    {
                        "skill": "defense"
                    }
                ],
                "dc": 16,
                "rp": 6,
                "lumber": 2,
                "stone": 1
            },
            "lots": 1
        },
        {
            "id": "brewery",
            "name": "structures.brewery.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-establish-trade-agreement"
                }
            ],
            "traits": [
                "building"
            ],
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1",
                "moreThanOncePerTurn": true,
                "note": "as long as you have fewer than 4 breweries in the settlement at that time"
            },
            "level": 1,
            "construction": {
                "skills": [
                    {
                        "skill": "agriculture"
                    }
                ],
                "dc": 15,
                "rp": 6,
                "lumber": 2
            },
            "lots": 1
        },
        {
            "id": "bridge-stone",
            "name": "structures.bridge-stone.name",
            "isBridge": true,
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 2,
            "construction": {
                "skills": [
                    {
                        "skill": "engineering"
                    }
                ],
                "dc": 16,
                "rp": 6,
                "stone": 1
            }
        },
        {
            "id": "bridge",
            "name": "structures.bridge.name",
            "isBridge": true,
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 2,
            "construction": {
                "skills": [
                    {
                        "skill": "engineering"
                    }
                ],
                "dc": 16,
                "rp": 6,
                "lumber": 1
            }
        },
        {
            "id": "castle-vk",
            "name": "structures.castle-vk.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 2,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 2,
                    "activity": "my-pledge-of-fealty"
                },
                {
                    "value": 2,
                    "activity": "my-send-diplomatic-envoy"
                },
                {
                    "value": 2,
                    "activity": "garrison-army"
                },
                {
                    "value": 2,
                    "activity": "my-recruit-army"
                },
                {
                    "value": 2,
                    "activity": "recover-army-damaged"
                },
                {
                    "value": 2,
                    "activity": "recover-army-defeated"
                },
                {
                    "value": 2,
                    "activity": "recover-army-lost"
                },
                {
                    "value": 2,
                    "activity": "recover-army-mired-pinned"
                },
                {
                    "value": 2,
                    "activity": "recover-army-shaken"
                },
                {
                    "value": 2,
                    "activity": "recover-army-weary"
                },
                {
                    "value": 2,
                    "activity": "my-manage-trade-agreements"
                },
                {
                    "value": 2,
                    "activity": "my-relocate-capital"
                }
            ],
            "increaseLeadershipActivities": true,
            "traits": [
                "building",
                "edifice",
                "famous",
                "infamous"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1d4"
            },
            "level": 9,
            "upgradeFrom": [
                "town-hall-vk"
            ],
            "construction": {
                "skills": [
                    {
                        "skill": "defense",
                    },
                    {
                        "skill": "industry",
                    },
                    {
                        "skill": "magic",
                    },
                    {
                        "skill": "statecraft",
                    }
                ],
                "rp": 54,
                "dc": 26,
                "lumber": 12,
                "stone": 12
            },
            "lots": 4,
            "increaseResourceDice": {
                "town": 1,
                "city": 2,
                "metropolis": 3
            }
        },
        {
            "id": "castle",
            "name": "structures.castle.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 2,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 2,
                    "activity": "my-pledge-of-fealty"
                },
                {
                    "value": 2,
                    "activity": "my-send-diplomatic-envoy"
                },
                {
                    "value": 2,
                    "activity": "garrison-army"
                },
                {
                    "value": 2,
                    "activity": "my-recruit-army"
                },
                {
                    "value": 2,
                    "activity": "recover-army-damaged"
                },
                {
                    "value": 2,
                    "activity": "recover-army-defeated"
                },
                {
                    "value": 2,
                    "activity": "recover-army-lost"
                },
                {
                    "value": 2,
                    "activity": "recover-army-mired-pinned"
                },
                {
                    "value": 2,
                    "activity": "recover-army-shaken"
                },
                {
                    "value": 2,
                    "activity": "recover-army-weary"
                }
            ],
            "increaseLeadershipActivities": true,
            "traits": [
                "building",
                "edifice",
                "famous",
                "infamous"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1d4"
            },
            "level": 9,
            "upgradeFrom": [
                "town-hall-vk"
            ],
            "construction": {
                "skills": [
                    {
                        "skill": "defense",
                    },
                    {
                        "skill": "industry",
                    },
                    {
                        "skill": "magic",
                    },
                    {
                        "skill": "statecraft",
                    }
                ],
                "rp": 54,
                "dc": 26,
                "lumber": 12,
                "stone": 12
            },
            "lots": 4
        },
        {
            "id": "cathedral",
            "name": "structures.cathedral.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "repair-reputation-corruption"
                }
            ],
            skillBonusRules: [
                {
                    "value": 3,
                    "skill": "folklore",
                    "activity": "my-quell-unrest"
                },
            ],
            "availableItemsRules": [
                {
                    "value": 3,
                    "group": "divine",
                    "maximumStacks": 3
                }
            ],
            "notes": "structures.cathedral.notes",
            "traits": [
                "building",
                "edifice",
                "famous",
                "infamous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "4"
            },
            "level": 15,
            "upgradeFrom": [
                "temple"
            ],
            "construction": {
                "skills": [
                    {
                        "skill": "folklore",
                    }
                ],
                "rp": 58,
                "dc": 34,
                "lumber": 20,
                "stone": 20
            },
            "lots": 4
        },
        {
            "id": "cemetery",
            "name": "structures.cemetery.name",
            "traits": [
                "yard"
            ],
            "affectsEvents": true,
            "affectsDowntime": false,
            "reducesUnrest": true,
            "level": 1,
            "construction": {
                "skills": [
                    {
                        "skill": "folklore"
                    }
                ],
                "dc": 15,
                "rp": 4,
                "stone": 1
            },
            "lots": 1
        },
        {
            "id": "construction-yard-vk",
            "name": "structures.construction-yard-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "build-structure"
                },
                {
                    "value": 1,
                    "activity": "repair-reputation-decay"
                },
                {
                    "value": 1,
                    "activity": "build-roads"
                },
                {
                    "value": 1,
                    "activity": "irrigation"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 10,
            "construction": {
                "skills": [
                    {
                        "skill": "engineering"
                    }
                ],
                "dc": 27,
                "rp": 40,
                "lumber": 10,
                "stone": 10
            },
            "lots": 4
        },
        {
            "id": "construction-yard",
            "name": "structures.construction-yard.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "build-structure"
                },
                {
                    "value": 1,
                    "activity": "repair-reputation-decay"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 10,
            "construction": {
                "skills": [
                    {
                        "skill": "engineering"
                    }
                ],
                "dc": 27,
                "rp": 40,
                "lumber": 10,
                "stone": 10
            },
            "lots": 4
        },
        {
            "id": "dump",
            "name": "structures.dump.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "demolish"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsEvents": true,
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 2,
            "construction": {
                "skills": [
                    {
                        "skill": "industry"
                    }
                ],
                "dc": 16,
                "rp": 4
            },
            "lots": 1
        },
        {
            "id": "embassy",
            "name": "structures.embassy.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-send-diplomatic-envoy"
                },
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 8,
            "construction": {
                "skills": [
                    {
                        "skill": "politics"
                    }
                ],
                "dc": 24,
                "rp": 26,
                "lumber": 10,
                "stone": 4,
                "luxuries": 6
            },
            "lots": 2
        },
        {
            "id": "festival-hall-vk",
            "name": "structures.festival-hall-vk.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "arts",
                    "activity": "my-quell-unrest"
                },
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "skills": [
                    {
                        "skill": "arts"
                    }
                ],
                "dc": 18,
                "rp": 7,
                "lumber": 3
            },
            "lots": 1,
        },
        {
            "id": "fishing-fleets-vk",
            "name": "structures.fishing-fleets-vk.name",
            "level": 5,
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "construction": {
                "skills": [
                    {
                        "skill": "boating",
                    }
                ],
                "dc": 20,
                "rp": 10,
                "lumber": 2
            },
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "my-quell-unrest",
                    "skill": "boating"
                }
            ],
            "consumptionReduction": 1,
            "consumptionReductionStacks": true
        },
        {
            "id": "foundry",
            "name": "structures.foundry.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "establish-work-site-mine"
                }
            ],
            "storage": {
                "ore": 1
            },
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 18,
                "rp": 16,
                "lumber": 5,
                "stone": 3,
                "ore": 2
            },
            "lots": 2
        },
        {
            "id": "garrison-vk",
            "name": "structures.garrison-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "outfit-army"
                },
                {
                    "value": 1,
                    "activity": "train-army"
                },
                {
                    "value": 1,
                    "activity": "fortify-hex-vk"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "moreThanOncePerTurn": true,
                "value": "1"
            },
            "level": 5,
            "upgradeFrom": [
                "barracks"
            ],
            "construction": {
                "skills": [
                    {
                        "skill": "warfare",
                    }
                ],
                "dc": 20,
                "rp": 28,
                "lumber": 6,
                "stone": 3
            },
            "lots": 2
        },
        {
            "id": "garrison",
            "name": "structures.garrison.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "outfit-army"
                },
                {
                    "value": 1,
                    "activity": "train-army"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "moreThanOncePerTurn": true,
                "value": "1"
            },
            "level": 5,
            "upgradeFrom": [
                "barracks"
            ],
            "construction": {
                "skills": [
                    {
                        "skill": "warfare",
                    }
                ],
                "dc": 20,
                "rp": 28,
                "lumber": 6,
                "stone": 3
            },
            "lots": 2
        },
        {
            "id": "general-store",
            "name": "structures.general-store.name",
            "preventItemLevelPenalty": true,
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "skills": [
                    {
                        "skill": "trade"
                    }
                ],
                "dc": 15,
                "rp": 8,
                "lumber": 1
            },
            "lots": 1
        },
        {
            "id": "gladiatorial-arena",
            "name": "structures.gladiatorial-arena.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "my-hire-adventurers"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 3,
                    "skill": "warfare",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.gladiatorial-arena.notes",
            "traits": [
                "edifice",
                "famous",
                "infamous",
                "yard"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 15,
            "construction": {
                "rp": 58,
                "lumber": 10,
                "stone": 30,
                "skills": [
                    {
                        "skill": "warfare",
                    }
                ],
                "dc": 34
            },
            "lots": 4
        },
        {
            "id": "granary-vk",
            "name": "structures.granary-vk.name",
            "storage": {
                "food": 1
            },
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "rp": 12,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "agriculture",
                    }
                ],
                "dc": 15
            },
            "lots": 1,
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "establish-farmland"
                }
            ]
        },
        {
            "id": "granary",
            "name": "structures.granary.name",
            "storage": {
                "food": 1
            },
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "rp": 12,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "agriculture"
                    }
                ],
                "dc": 15
            },
            "lots": 1
        },
        {
            "id": "guildhall",
            "name": "structures.guildhall.name",
            "notes": "structures.guildhall.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 5,
            "construction": {
                "rp": 34,
                "lumber": 8,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 20
            },
            "upgradeFrom": [
                "trade-shop"
            ],
            "lots": 2
        },
        {
            "id": "herbalist",
            "name": "structures.herbalist.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "my-quell-unrest",
                    "skill": "defense"
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "rp": 10,
                "lumber": 1,
                "skills": [
                    {
                        "skill": "wilderness"
                    }
                ],
                "dc": 15
            },
            "lots": 1
        },
        {
            "id": "hospital",
            "name": "structures.hospital.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "my-quell-unrest",
                    "skill": "defense"
                }
            ],
            "notes": "structures.hospital.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 9,
            "upgradeFrom": [
                "herbalist"
            ],
            "construction": {
                "rp": 30,
                "lumber": 10,
                "stone": 6,
                "skills": [
                    {
                        "skill": "defense",
                    }
                ],
                "dc": 26
            },
            "lots": 2
        },
        {
            "id": "houses",
            "name": "structures.houses.name",
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "upgradeFrom": [
                "tenement"
            ],
            "construction": {
                "rp": 3,
                "lumber": 1,
                "skills": [
                    {
                        "skill": "industry"
                    }
                ],
                "dc": 15
            },
            "lots": 1
        },
        {
            "id": "illicit-market",
            "name": "structures.illicit-market.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-craft-luxuries"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "building",
                "infamous"
            ],
            "gainRuin": {
                "value": "1",
                "ruin": "crime",
                "moreThanOncePerTurn": true
            },
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 6,
            "construction": {
                "rp": 50,
                "lumber": 5,
                "skills": [
                    {
                        "skill": "intrigue",
                    }
                ],
                "dc": 22
            },
            "lots": 1
        },
        {
            "id": "inn-vk",
            "name": "structures.inn-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-hire-adventurers"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "rp": 10,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "trade"
                    }
                ],
                "dc": 15
            },
            "lots": 1,
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "clear-hex-vk",
                    "skill": "exploration"
                }
            ]
        },
        {
            "id": "inn",
            "name": "structures.inn.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-hire-adventurers"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "rp": 10,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "trade"
                    }
                ],
                "dc": 15
            },
            "lots": 1
        },
        {
            "id": "jail",
            "name": "structures.jail.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "intrigue",
                    "activity": "my-quell-unrest"
                }
            ],
            "reduceRuinBy": {
                "value": "1",
                "ruin": "crime"
            },
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesRuin": true,
            "level": 2,
            "construction": {
                "rp": 14,
                "lumber": 4,
                "stone": 4,
                "ore": 2,
                "skills": [
                    {
                        "skill": "defense"
                    }
                ],
                "dc": 16
            },
            "lots": 1
        },
        {
            "id": "keep",
            "name": "structures.keep.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "deploy-army"
                },
                {
                    "value": 1,
                    "activity": "garrison-army"
                },
                {
                    "value": 1,
                    "activity": "train-army"
                }
            ],
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 3,
            "construction": {
                "rp": 32,
                "lumber": 8,
                "stone": 8,
                "skills": [
                    {
                        "skill": "defense",
                    }
                ],
                "dc": 18
            },
            "lots": 2
        },
        {
            "id": "library-vk",
            "name": "structures.library-vk.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "scholarship",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.library-vk.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 2,
            "construction": {
                "rp": 6,
                "lumber": 4,
                "stone": 2,
                "skills": [
                    {
                        "skill": "scholarship",
                    }
                ],
                "dc": 16
            },
            "lots": 1,
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-create-a-masterpiece"
                }
            ]
        },
        {
            "id": "library",
            "name": "structures.library.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "scholarship",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.library.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 2,
            "construction": {
                "rp": 6,
                "lumber": 4,
                "stone": 2,
                "skills": [
                    {
                        "skill": "scholarship",
                    }
                ],
                "dc": 16
            },
            "lots": 1
        },
        {
            "id": "lumberyard",
            "name": "structures.lumberyard.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "establish-work-site-lumber"
                }
            ],
            "storage": {
                "lumber": 1
            },
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 16,
                "lumber": 5,
                "ore": 1,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 18
            },
            "lots": 2
        },
        {
            "id": "luxury-store",
            "name": "structures.luxury-store.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-establish-trade-agreement"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "luxury",
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 6,
            "upgradeFrom": [
                "general-store"
            ],
            "construction": {
                "rp": 28,
                "lumber": 10,
                "luxuries": 6,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 22
            },
            "lots": 1
        },
        {
            "id": "magic-shop-vk",
            "name": "structures.magic-shop-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-create-a-masterpiece"
                },
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "magical",
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 8,
            "upgradeFrom": [
                "luxury-store"
            ],
            "construction": {
                "rp": 44,
                "lumber": 8,
                "stone": 6,
                "luxuries": 6,
                "skills": [
                    {
                        "skill": "magic",
                    }
                ],
                "dc": 24
            },
            "lots": 1
        },
        {
            "id": "magic-shop",
            "name": "structures.magic-shop.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-create-a-masterpiece"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "magical",
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 8,
            "upgradeFrom": [
                "luxury-store"
            ],
            "construction": {
                "rp": 44,
                "lumber": 8,
                "stone": 6,
                "luxuries": 6,
                "skills": [
                    {
                        "skill": "magic",
                    }
                ],
                "dc": 24
            },
            "lots": 1
        },
        {
            "id": "magical-streetlamps",
            "name": "structures.magical-streetlamps.name",
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsDowntime": false,
            "reducesRuin": true,
            "reduceRuinBy": {
                "value": "1",
                "ruin": "crime"
            },
            "level": 5,
            "construction": {
                "rp": 20,
                "skills": [
                    {
                        "skill": "magic",
                    }
                ],
                "dc": 20
            }
        },
        {
            "id": "mansion",
            "name": "structures.mansion.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-boost-culture"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 5,
            "upgradeFrom": [
                "houses"
            ],
            "construction": {
                "rp": 10,
                "lumber": 6,
                "stone": 3,
                "luxuries": 6,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 20
            },
            "lots": 1
        },
        {
            "id": "marketplace",
            "name": "structures.marketplace.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-establish-trade-agreement"
                }
            ],
            "preventItemLevelPenalty": true,
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 4,
            "upgradeFrom": [
                "general-store"
            ],
            "construction": {
                "rp": 48,
                "lumber": 4,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 19
            },
            "lots": 2
        },
        {
            "id": "menagerie",
            "name": "structures.menagerie.name",
            "skillBonusRules": [
                {
                    "value": 2,
                    "skill": "wilderness",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.menagerie.notes",
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "reducesRuin": true,
            "level": 12,
            "upgradeFrom": [
                "park"
            ],
            "construction": {
                "rp": 26,
                "lumber": 14,
                "stone": 10,
                "ore": 10,
                "skills": [
                    {
                        "skill": "wilderness",
                    }
                ],
                "dc": 30
            },
            "lots": 4
        },
        {
            "id": "military-academy",
            "name": "structures.military-academy.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "train-army"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 2,
                    "skill": "warfare",
                    "activity": "my-pledge-of-fealty"
                }
            ],
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 12,
            "upgradeFrom": [
                "academy"
            ],
            "construction": {
                "rp": 36,
                "lumber": 12,
                "stone": 10,
                "ore": 6,
                "skills": [
                    {
                        "skill": "warfare",
                    }
                ],
                "dc": 30
            },
            "lots": 2
        },
        {
            "id": "mill",
            "name": "structures.mill.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                }
            ],
            "consumptionReduction": 1,
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 2,
            "construction": {
                "rp": 6,
                "lumber": 2,
                "stone": 1,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 16
            },
            "lots": 1
        },
        {
            "id": "mint",
            "name": "structures.mint.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "my-capital-investment"
                },
                {
                    "value": 3,
                    "activity": "my-boost-economy"
                },
                {
                    "value": 3,
                    "activity": "repair-reputation-crime"
                }
            ],
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 15,
            "construction": {
                "rp": 30,
                "lumber": 12,
                "stone": 16,
                "ore": 20,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 34
            },
            "lots": 1
        },
        {
            "id": "monument-vk",
            "name": "structures.monument-vk.name",
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "reduceRuinBy": {
                "value": "1",
                "ruin": "any"
            },
            "level": 3,
            "construction": {
                "rp": 6,
                "stone": 1,
                "skills": [
                    {
                        "skill": "arts",
                    }
                ],
                "dc": 18
            },
            "lots": 1,
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-create-a-masterpiece"
                }
            ]
        },
        {
            "id": "monument",
            "name": "structures.monument.name",
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "reduceRuinBy": {
                "value": "1",
                "ruin": "any"
            },
            "level": 3,
            "construction": {
                "rp": 6,
                "stone": 1,
                "skills": [
                    {
                        "skill": "arts",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "museum",
            "name": "structures.museum.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "arts",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.museum.notes",
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "level": 5,
            "construction": {
                "rp": 30,
                "lumber": 6,
                "stone": 2,
                "skills": [
                    {
                        "skill": "exploration",
                    }
                ],
                "dc": 20
            },
            "lots": 2
        },
        {
            "id": "noble-villa",
            "name": "structures.noble-villa.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-boost-culture"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "politics",
                    "activity": "my-quell-unrest"
                }
            ],
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2"
            },
            "level": 9,
            "upgradeFrom": [
                "mansion"
            ],
            "construction": {
                "rp": 24,
                "lumber": 10,
                "stone": 8,
                "luxuries": 6,
                "skills": [
                    {
                        "skill": "politics",
                    }
                ],
                "dc": 19
            },
            "lots": 2
        },
        {
            "id": "occult-shop-vk",
            "name": "structures.occult-shop-vk.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "my-create-a-masterpiece"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "occult",
                    "maximumStacks": 3
                }
            ],
            "notes": "structures.occult-shop-vk.notes",
            "traits": [
                "building"
            ],
            "upgradeFrom": [
                "magic-shop"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 13,
            "construction": {
                "rp": 68,
                "lumber": 12,
                "stone": 6,
                "luxuries": 12,
                "skills": [
                    {
                        "skill": "magic",
                    }
                ],
                "dc": 32
            },
            "lots": 1
        },
        {
            "id": "occult-shop",
            "name": "structures.occult-shop.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "my-create-a-masterpiece"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "occult",
                    "maximumStacks": 3
                }
            ],
            "notes": "structures.occult-shop.notes",
            "traits": [
                "building"
            ],
            "upgradeFrom": [
                "magic-shop"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 13,
            "construction": {
                "rp": 68,
                "lumber": 12,
                "stone": 6,
                "luxuries": 12,
                "skills": [
                    {
                        "skill": "magic",
                    }
                ],
                "dc": 32
            },
            "lots": 1
        },
        {
            "id": "opera-house",
            "name": "structures.opera-house.name",
            "skillBonusRules": [
                {
                    "value": 3,
                    "activity": "my-quell-unrest",
                    "skill": "arts"
                },
                {
                    "value": 3,
                    "activity": "my-create-a-masterpiece",
                    "skill": "arts"
                }
            ],
            "notes": "structures.opera-house.notes",
            "traits": [
                "building",
                "edifice",
                "famous",
                "infamous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2"
            },
            "level": 15,
            "upgradeFrom": [
                "theater"
            ],
            "construction": {
                "rp": 40,
                "lumber": 20,
                "stone": 16,
                "luxuries": 18,
                "skills": [
                    {
                        "skill": "arts",
                    }
                ],
                "dc": 34
            },
            "lots": 2
        },
        {
            "id": "orphanage",
            "name": "structures.orphanage.name",
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 2,
            "upgradeFrom": [
                "houses"
            ],
            "construction": {
                "rp": 6,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "industry"
                    }
                ],
                "dc": 16
            },
            "lots": 1
        },
        {
            "id": "palace-vk",
            "name": "structures.palace-vk.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 3,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 3,
                    "activity": "my-pledge-of-fealty"
                },
                {
                    "value": 3,
                    "activity": "my-send-diplomatic-envoy"
                },
                {
                    "value": 3,
                    "activity": "garrison-army"
                },
                {
                    "value": 3,
                    "activity": "recover-army-damaged"
                },
                {
                    "value": 3,
                    "activity": "recover-army-defeated"
                },
                {
                    "value": 3,
                    "activity": "recover-army-lost"
                },
                {
                    "value": 3,
                    "activity": "recover-army-mired-pinned"
                },
                {
                    "value": 3,
                    "activity": "recover-army-shaken"
                },
                {
                    "value": 3,
                    "activity": "recover-army-weary"
                },
                {
                    "value": 3,
                    "activity": "my-recruit-army"
                },
                {
                    "value": 3,
                    "activity": "my-manage-trade-agreements"
                },
                {
                    "value": 3,
                    "activity": "my-relocate-capital"
                }
            ],
            "leadershipActivityRules": [
                {
                    "value": 3
                }
            ],
            "increaseLeadershipActivities": true,
            "traits": [
                "building",
                "edifice",
                "famous",
                "infamous"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "10"
            },
            "level": 15,
            "upgradeFrom": [
                "castle",
                "castle-vk"
            ],
            "construction": {
                "rp": 108,
                "lumber": 20,
                "stone": 20,
                "ore": 15,
                "luxuries": 12,
                "skills": [
                    {
                        "skill": "defense",
                    },
                    {
                        "skill": "industry",
                    },
                    {
                        "skill": "magic",
                    },
                    {
                        "skill": "statecraft",
                    }
                ],
                "dc": 34
            },
            "lots": 4,
            "increaseResourceDice": {
                "town": 1,
                "city": 2,
                "metropolis": 4
            }
        },
        {
            "id": "palace",
            "name": "structures.palace.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 3,
                    "activity": "new-leadership-vk"
                },
                {
                    "value": 3,
                    "activity": "my-pledge-of-fealty"
                },
                {
                    "value": 3,
                    "activity": "my-send-diplomatic-envoy"
                },
                {
                    "value": 3,
                    "activity": "garrison-army"
                },
                {
                    "value": 3,
                    "activity": "recover-army-damaged"
                },
                {
                    "value": 3,
                    "activity": "recover-army-defeated"
                },
                {
                    "value": 3,
                    "activity": "recover-army-lost"
                },
                {
                    "value": 3,
                    "activity": "recover-army-mired-pinned"
                },
                {
                    "value": 3,
                    "activity": "recover-army-shaken"
                },
                {
                    "value": 3,
                    "activity": "recover-army-weary"
                },
                {
                    "value": 3,
                    "activity": "my-recruit-army"
                }
            ],
            "leadershipActivityRules": [
                {
                    "value": 3
                }
            ],
            "increaseLeadershipActivities": true,
            "traits": [
                "building",
                "edifice",
                "famous",
                "infamous"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "10"
            },
            "level": 15,
            "upgradeFrom": [
                "castle",
                "castle-vk"
            ],
            "construction": {
                "rp": 108,
                "lumber": 20,
                "stone": 20,
                "ore": 15,
                "luxuries": 12,
                "skills": [
                    {
                        "skill": "defense",
                    },
                    {
                        "skill": "industry",
                    },
                    {
                        "skill": "magic",
                    },
                    {
                        "skill": "statecraft",
                    }
                ],
                "dc": 34
            },
            "lots": 4
        },
        {
            "id": "park",
            "name": "structures.park.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "wilderness",
                    "activity": "my-quell-unrest"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 3,
            "construction": {
                "rp": 5,
                "skills": [
                    {
                        "skill": "wilderness"
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "paved-streets",
            "name": "structures.paved-streets.name",
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 4,
            "construction": {
                "rp": 12,
                "stone": 6,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 19
            }
        },
        {
            "id": "pier-vk",
            "name": "structures.pier-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 16,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "boating"
                    }
                ],
                "dc": 18
            },
            "lots": 1,
            "consumptionReduction": 1
        },
        {
            "id": "pier",
            "name": "structures.pier.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 16,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "boating"
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "printing-house",
            "name": "structures.printing-house.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "my-boost-culture"
                },
                {
                    "value": 2,
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.printing-house.notes",
            "unlockActivities": [
                "read-all-about-it"
            ],
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 10,
            "construction": {
                "rp": 48,
                "lumber": 14,
                "luxuries": 12,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 27
            },
            "lots": 2
        },
        {
            "id": "rubble",
            "name": "structures.rubble.name",
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 0,
            "lots": 1
        },
        {
            "id": "sacred-grove",
            "name": "structures.sacred-grove.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "folklore",
                    "activity": "my-quell-unrest"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "primal",
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 5,
            "construction": {
                "rp": 36,
                "skills": [
                    {
                        "skill": "wilderness",
                    }
                ],
                "dc": 20
            },
            "lots": 1
        },
        {
            "id": "secure-warehouse",
            "name": "structures.secure-warehouse.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-craft-luxuries"
                }
            ],
            "storage": {
                "luxuries": 1
            },
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 6,
            "construction": {
                "rp": 24,
                "lumber": 6,
                "stone": 6,
                "ore": 4,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 22
            },
            "lots": 2
        },
        {
            "id": "sewer-system",
            "name": "structures.sewer-system.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-craft-luxuries"
                }
            ],
            "consumptionReduction": 1,
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsEvents": true,
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 7,
            "construction": {
                "rp": 24,
                "lumber": 8,
                "stone": 8,
                "skills": [
                    {
                        "skill": "engineering",
                    }
                ],
                "dc": 23
            }
        },
        {
            "id": "shrine",
            "name": "structures.shrine.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "my-quell-unrest",
                    "skill": "folklore"
                },
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "divine",
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 1,
            "construction": {
                "rp": 8,
                "lumber": 2,
                "stone": 1,
                "skills": [
                    {
                        "skill": "folklore",
                    }
                ],
                "dc": 15
            },
            "lots": 1
        },
        {
            "id": "smithy-vk",
            "name": "structures.smithy-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-trade-commodities"
                },
                {
                    "value": 1,
                    "activity": "outfit-army"
                }
            ],
            "notes": "structures.smithy-vk.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 8,
                "lumber": 2,
                "stone": 1,
                "ore": 1,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 18
            },
            "lots": 1,
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "clear-hex-vk",
                    "skill": "engineering"
                }
            ]
        },
        {
            "id": "smithy",
            "name": "structures.smithy.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-trade-commodities"
                },
                {
                    "value": 1,
                    "activity": "outfit-army"
                }
            ],
            "notes": "structures.smithy.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 8,
                "lumber": 2,
                "stone": 1,
                "ore": 1,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "specialized-artisan",
            "name": "structures.specialized-artisan.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-craft-luxuries"
                }
            ],
            "notes": "structures.specialized-artisan.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 4,
            "construction": {
                "rp": 10,
                "lumber": 4,
                "luxuries": 1,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 19
            },
            "lots": 1
        },
        {
            "id": "stable",
            "name": "structures.stable.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-establish-trade-agreement"
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 10,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "wilderness",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "stockyard",
            "name": "structures.stockyard.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                }
            ],
            "consumptionReduction": 1,
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 20,
                "lumber": 4,
                "skills": [
                    {
                        "skill": "industry"
                    }
                ],
                "dc": 18
            },
            "lots": 4
        },
        {
            "id": "stonemason",
            "name": "structures.stonemason.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "establish-work-site-quarry"
                }
            ],
            "storage": {
                "stone": 1
            },
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 16,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 18
            },
            "lots": 2
        },
        {
            "id": "tannery",
            "name": "structures.tannery.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-trade-commodities"
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 6,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "industry",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "tavern-dive-vk",
            "name": "structures.tavern-dive-vk.name",
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 1,
            "construction": {
                "rp": 12,
                "lumber": 1,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 15
            },
            "lots": 1,
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "clear-hex-vk",
                    "skill": "exploration"
                }
            ]
        },
        {
            "id": "tavern-dive",
            "name": "structures.tavern-dive.name",
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 1,
            "construction": {
                "rp": 12,
                "lumber": 1,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 15
            },
            "lots": 1
        },
        {
            "id": "tavern-luxury-vk",
            "name": "structures.tavern-luxury-vk.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "my-hire-adventurers"
                },
                {
                    "value": 2,
                    "activity": "my-reconnoiter-hex"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 2,
                    "skill": "trade",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.tavern-luxury-vk.notes",
            "traits": [
                "building",
                "famous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1d4+1"
            },
            "level": 9,
            "upgradeFrom": [
                "tavern-popular",
                "tavern-popular-vk"
            ],
            "construction": {
                "rp": 48,
                "lumber": 10,
                "stone": 8,
                "luxuries": 8,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 26
            },
            "lots": 2
        },
        {
            "id": "tavern-luxury",
            "name": "structures.tavern-luxury.name",
            "activityBonusRules": [
                {
                    "value": 2,
                    "activity": "my-hire-adventurers"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 2,
                    "skill": "trade",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.tavern-luxury.notes",
            "traits": [
                "building",
                "famous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1d4+1"
            },
            "level": 9,
            "upgradeFrom": [
                "tavern-popular",
                "tavern-popular-vk"
            ],
            "construction": {
                "rp": 48,
                "lumber": 10,
                "stone": 8,
                "luxuries": 8,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 26
            },
            "lots": 2
        },
        {
            "id": "tavern-popular-vk",
            "name": "structures.tavern-popular-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-hire-adventurers"
                },
                {
                    "value": 1,
                    "activity": "my-reconnoiter-hex"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "trade",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.tavern-popular-vk.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2"
            },
            "level": 3,
            "upgradeFrom": [
                "tavern-dive",
                "tavern-dive-vk"
            ],
            "construction": {
                "rp": 24,
                "lumber": 6,
                "stone": 2,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "tavern-popular",
            "name": "structures.tavern-popular.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-hire-adventurers"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "trade",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.tavern-popular.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2"
            },
            "level": 3,
            "upgradeFrom": [
                "tavern-dive",
                "tavern-dive-vk"
            ],
            "construction": {
                "rp": 24,
                "lumber": 6,
                "stone": 2,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "tavern-world-class-vk",
            "name": "structures.tavern-world-class-vk.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "my-hire-adventurers"
                },
                {
                    "value": 3,
                    "activity": "repair-reputation-strife"
                },
                {
                    "value": 3,
                    "activity": "my-reconnoiter-hex"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 3,
                    "skill": "trade",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.tavern-world-class-vk.notes",
            "traits": [
                "building",
                "edifice",
                "famous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2d4"
            },
            "level": 15,
            "upgradeFrom": [
                "tavern-luxury",
                "tavern-luxury-vk"
            ],
            "construction": {
                "rp": 64,
                "lumber": 18,
                "stone": 15,
                "luxuries": 15,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 34
            },
            "lots": 2
        },
        {
            "id": "tavern-world-class",
            "name": "structures.tavern-world-class.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "my-hire-adventurers"
                },
                {
                    "value": 3,
                    "activity": "repair-reputation-strife"
                }
            ],
            "skillBonusRules": [
                {
                    "value": 3,
                    "skill": "trade",
                    "activity": "my-quell-unrest"
                }
            ],
            "notes": "structures.tavern-world-class.notes",
            "traits": [
                "building",
                "edifice",
                "famous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2d4"
            },
            "level": 15,
            "upgradeFrom": [
                "tavern-luxury",
                "tavern-luxury-vk"
            ],
            "construction": {
                "rp": 64,
                "lumber": 18,
                "stone": 15,
                "luxuries": 15,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 34
            },
            "lots": 2
        },
        {
            "id": "temple",
            "name": "structures.temple.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "skill": "folklore",
                    "activity": "my-quell-unrest"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "group": "divine",
                    "maximumStacks": 3
                }
            ],
            "traits": [
                "building",
                "famous",
                "infamous"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "2"
            },
            "level": 7,
            "upgradeFrom": [
                "shrine"
            ],
            "construction": {
                "rp": 32,
                "lumber": 6,
                "stone": 6,
                "skills": [
                    {
                        "skill": "folklore",
                    }
                ],
                "dc": 23
            },
            "lots": 2
        },
        {
            "id": "tenement",
            "name": "structures.tenement.name",
            "traits": [
                "building",
                "residential"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "gainRuin": {
                "value": "1",
                "ruin": "any",
                "moreThanOncePerTurn": true
            },
            "level": 0,
            "construction": {
                "rp": 1,
                "lumber": 1,
                "skills": [
                    {
                        "skill": "industry"
                    }
                ],
                "dc": 14
            },
            "lots": 1
        },
        {
            "id": "theater",
            "name": "structures.theater.name",
            "skillBonusRules": [
                {
                    "value": 2,
                    "activity": "my-quell-unrest",
                    "skill": "arts"
                },
            ],
            "notes": "structures.theater.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 9,
            "upgradeFrom": [
                "festival-hall",
                "festival-hall-vk"
            ],
            "construction": {
                "rp": 24,
                "lumber": 8,
                "stone": 3,
                "skills": [
                    {
                        "skill": "arts",
                    }
                ],
                "dc": 26
            },
            "lots": 2
        },
        {
            "id": "thieves-guild",
            "name": "structures.thieves-guild.name",
            "skillBonusRules": [
                {
                    "value": 1,
                    "activity": "my-quell-unrest",
                    "skill": "intrigue"
                }
            ],
            "notes": "structures.thieves-guild.notes",
            "traits": [
                "building",
                "infamous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "gainRuin": {
                "value": "1",
                "ruin": "crime",
                "moreThanOncePerTurn": true
            },
            "level": 5,
            "construction": {
                "rp": 25,
                "lumber": 4,
                "skills": [
                    {
                        "skill": "intrigue",
                    }
                ],
                "dc": 20
            },
            "lots": 1
        },
        {
            "id": "town-hall-vk",
            "name": "structures.town-hall-vk.name",
            "increaseLeadershipActivities": true,
            "traits": [
                "building",
                "edifice"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 2,
            "construction": {
                "rp": 22,
                "lumber": 4,
                "stone": 4,
                "skills": [
                    {
                        "skill": "defense",
                    },
                    {
                        "skill": "industry",
                    },
                    {
                        "skill": "magic",
                    },
                    {
                        "skill": "statecraft",
                    }
                ],
                "dc": 16
            },
            "lots": 2,
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-manage-trade-agreements"
                },
            ],
            "increaseResourceDice": {
                "town": 1
            }
        },
        {
            "id": "trade-shop",
            "name": "structures.trade-shop.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-purchase-commodities"
                }
            ],
            "notes": "structures.trade-shop.notes",
            "traits": [
                "building"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 3,
            "construction": {
                "rp": 10,
                "lumber": 2,
                "skills": [
                    {
                        "skill": "trade",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "university",
            "name": "structures.university.name",
            "activityBonusRules": [
                {
                    "value": 3,
                    "activity": "my-create-a-masterpiece"
                }
            ],
            "notes": "structures.university.notes",
            "traits": [
                "building",
                "edifice",
                "famous"
            ],
            "affectsDowntime": true,
            "reducesUnrest": false,
            "level": 15,
            "upgradeFrom": [
                "academy"
            ],
            "construction": {
                "rp": 78,
                "lumber": 18,
                "stone": 18,
                "luxuries": 18,
                "skills": [
                    {
                        "skill": "scholarship",
                    }
                ],
                "dc": 34
            },
            "lots": 4
        },
        {
            "id": "wall-stone",
            "name": "structures.wall-stone.name",
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1",
                "moreThanOncePerTurn": true,
                "note": "as long as it's the first wall in a settlement"
            },
            "level": 5,
            "upgradeFrom": [
                "wall-wooden"
            ],
            "construction": {
                "rp": 4,
                "stone": 8,
                "skills": [
                    {
                        "skill": "defense",
                    }
                ],
                "dc": 20
            }
        },
        {
            "id": "wall-wooden",
            "name": "structures.wall-wooden.name",
            "traits": [
                "infrastructure"
            ],
            "lots": 0,
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1",
                "moreThanOncePerTurn": true,
                "note": "as long as it's the first wall in a settlement"
            },
            "level": 1,
            "construction": {
                "rp": 2,
                "lumber": 4,
                "skills": [
                    {
                        "skill": "defense"
                    }
                ],
                "dc": 15
            }
        },
        {
            "id": "watchtower-stone",
            "name": "structures.watchtower-stone.name",
            "stacksWith": "watchtower",
            "settlementEventRules": [
                {
                    "value": 1
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 3,
            "construction": {
                "rp": 12,
                "stone": 4,
                "skills": [
                    {
                        "skill": "defense",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "watchtower",
            "name": "structures.watchtower.name",
            "settlementEventRules": [
                {
                    "value": 1
                }
            ],
            "traits": [
                "building"
            ],
            "affectsDowntime": false,
            "reducesUnrest": true,
            "reduceUnrestBy": {
                "value": "1"
            },
            "level": 3,
            "construction": {
                "rp": 12,
                "lumber": 4,
                "skills": [
                    {
                        "skill": "defense",
                    }
                ],
                "dc": 18
            },
            "lots": 1
        },
        {
            "id": "waterfront-vk",
            "name": "structures.waterfront-vk.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                },
                {
                    "value": 1,
                    "activity": "my-establish-trade-agreement"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "maximumStacks": 1
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 8,
            "upgradeFrom": [
                "pier",
                "pier-vk"
            ],
            "construction": {
                "rp": 90,
                "lumber": 10,
                "skills": [
                    {
                        "skill": "boating",
                    }
                ],
                "dc": 24
            },
            "lots": 4,
            "consumptionReduction": 2,
            "ignoreConsumptionReductionOf": [
                "pier-vk"
            ]
        },
        {
            "id": "waterfront",
            "name": "structures.waterfront.name",
            "activityBonusRules": [
                {
                    "value": 1,
                    "activity": "my-gather-livestock"
                },
                {
                    "value": 1,
                    "activity": "my-establish-trade-agreement"
                }
            ],
            "availableItemsRules": [
                {
                    "value": 1,
                    "maximumStacks": 1,
                    "alwaysStacks": true
                }
            ],
            "traits": [
                "yard"
            ],
            "affectsDowntime": false,
            "reducesUnrest": false,
            "level": 8,
            "upgradeFrom": [
                "pier",
                "pier-vk"
            ],
            "construction": {
                "rp": 90,
                "lumber": 10,
                "skills": [
                    {
                        "skill": "boating",
                    }
                ],
                "dc": 24
            },
            "lots": 4
        },
    ]
}
