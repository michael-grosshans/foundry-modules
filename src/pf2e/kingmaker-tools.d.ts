declare type Skill = 'agriculture' | 'arts' | 'boating' | 'defense' |
    'engineering' | 'exploration' | 'folklore' | 'industry' |
    'intrigue' | 'magic' | 'politics' | 'scholarship' |
    'statecraft' | 'trade' | 'warfare' | 'wilderness';

declare type SkillRank = 0 | 1 | 2 | 3 | 4;
declare type CheckResult = 'criticalSuccess' | 'success' | 'failure' | 'criticalFailure';
declare type Ability = 'culture' | 'economy' | 'loyalty' | 'stability';
declare type Ruin = 'corruption' | 'crime' | 'decay' | 'strife';
declare type Commodity = "luxuries" | "food" | 'ore' | 'lumber' | 'stone'
declare type OtherResources =
    "unrest"
    | "fame"
    | "creative-solution"
    | "supernatural-solution"
    | "resource-dice"
    | "resource-points"
    | "rolled-resource-dice";

declare type RuinState = {
    penalty: number;
    threshold: number;
    value: number;
}

declare type LeaderRole =
    "ruler"
    | "counselor"
    | "general"
    | "emissary"
    | "magister"
    | "treasurer"
    | "viceroy"
    | "warden";

declare type ModifierType = 'status' | 'untyped' | 'item' | 'circumstance'

declare type ActivityID =
    | UpkeepActivities
    | LeadershipActivity
    | RegionActivity
    | ArmyActivity
    | CivicActivity

declare type UpkeepActivities =
    'new-leadership-vk';

declare type CivicActivity =
    'build-structure'|
    'demolish';

declare type ArmyActivity =
    'deploy-army' |
    "garrison-army" |
    "offensive-gambit" |
    'outfit-army' |
    "recover-army-damaged" |
    "recover-army-defeated" |
    "recover-army-lost" |
    "recover-army-mired-pinned" |
    "recover-army-shaken" |
    "recover-army-weary" |
    'train-army';

declare type RegionActivity =
    "abandon-hex"|
    "build-roads"|
    "claim-hex"|
    'clear-hex-vk'|
    'establish-farmland'|
    'establish-settlement'|
    'establish-work-site-lumber'|
    'establish-work-site-mine'|
    'establish-work-site-quarry'|
    'fortify-hex-vk'|
    "irrigation"|
    "my-reconnoiter-hex";

declare type LeadershipActivity =  |
    // Bonus
    "my-boost-stability" |
    "my-boost-culture" |
    "my-boost-economy" |
    "my-boost-loyalty" |
    "my-focused-attention-vk" |
    // Commodities
    "my-craft-luxuries" |
    "my-gather-livestock" |
    "my-purchase-commodities" |
    // Bonus
    "my-hire-adventurers" |
    // Fortune
    "my-create-a-masterpiece" |
    // Repair
    'repair-reputation-corruption' |
    'repair-reputation-crime' |
    'repair-reputation-strife' |
    'repair-reputation-decay' |
    "my-quell-unrest" |
    // Resources
    "my-capital-investment" |
    "my-trade-commodities" |
    "my-manage-trade-agreements" |
    // Special
    "my-establish-trade-agreement" |
    "my-pledge-of-fealty" |
    "my-recruit-army" |
    "my-relocate-capital" |
    "my-send-diplomatic-envoy" |
    "my-tap-treasury" |
    // Benefits
    "my-get-discount" |
    "my-learn-from-others" |
    "my-produce-alchemy" |
    "my-produce-snares" |
    "my-produce-arcane-scrolls" |
    "my-produce-divine-scrolls" |
    "my-produce-talismans" |
    "my-academical-research" |
    "my-graft-research" |
    "my-tattoo-research" |
    "my-divine-donations" |
    "my-leaders-feast" |
    "my-public-feast" |
    //
    "read-all-about-it"
    ;


declare type BlacklistedActivity =
    'new-leadership' |
    'fortify-hex' |
    'clear-hex' |
    'retrain-vk'  |
    "capital-investment" |
    'reconnoiter-hex-vk' |
    "celebrate-holiday" |
    "celebrate-holiday-vk" |
    "clandestine-business" |
    "collect-taxes" |
    "craft-luxuries" |
    "create-a-masterpiece" |
    "creative-solution" |
    "decadent-feasts" |
    "deliberate-planning" |
    "establish-trade-agreement" |
    "evangelize-the-end" |
    "false-victory" |
    "focused-attention" |
    "focused-attention-vk" |
    "gather-livestock" |
    "go-fishing" |
    "harvest-crops" |
    "harvest-lily-pollen" |
    "hire-adventurers" |
    "improve-lifestyle" |
    "infiltration" |
    "manage-trade-agreements" |
    "pledge-of-fealty" |
    "preventative-measures" |
    "process-hidden-fees" |
    "prognostication" |
    "provide-care" |
    "purchase-commodities" |
    "quell-unrest" |
    "reconnoiter-hex" |
    "recruit-army" |
    "recruit-monsters" |
    "relocate-capital" |
    "repair-the-flooded-mine" |
    "request-foreign-aid" |
    "request-foreign-aid-vk" |
    "rest-and-relax" |
    "send-diplomatic-envoy" |
    "show-of-force" |
    "spread-the-legend" |
    "supernatural-solution" |
    "supplementary-hunting" |
    "take-charge-vk" |
    "tap-treasury" |
    "trade-commodities" |
    "warfare-exercises"

declare type Phase = 'commerce' | 'leadership' | 'event' | 'region';
declare type ApplyIfAbility = { in: ["@ability", Ability[]] }
declare type ApplyIfActivity = { in: ["@activity", ActivityID[]] }
declare type ApplyIfSkill = { in: ["@skill", Skill[]] }
declare type ApplyIfPhase = { in: ["@phase", Phase[]] }
declare type ApplyIf = ApplyIfAbility | ApplyIfActivity | ApplyIfSkill | ApplyIfPhase;
declare type KingdomModifier = {
    name: string;
    consumedAfterRoll?: boolean;
    phase?: Phase
    type: ModifierType;
    applyIf?: ApplyIf[];
    enabled: boolean;
    value: number;
    turns?: number;
};

declare type PartySheetWithKingdom = {
    flags: {
        "pf2e-kingmaker-tools": {
            "kingdom-sheet": Kingdom
        }
    }
    update: (data: {
        flags: {
            "pf2e-kingmaker-tools": {
                "kingdom-sheet": Partial<Kingdom>
            }
        }
    }) => Promise<void>
}

declare type Kingdom = {
    skillRanks: Record<Skill, SkillRank>;
    level: number;
    abilityScores: Record<Ability, number>;
    leaders: Record<LeaderRole, { invested: boolean }>;
    modifiers: KingdomModifier[];
    unrest: number;
    ruin: Record<Ruin, RuinState>;
    activityBlacklist: ActivityID[];
    homebrewActivities: Activity[];
}

declare type ActivityResult = {
    msg: string
    modifiers?: {}[]
}

declare type ActivityModifier = {
    enabled: boolean;
    name: string;
    value: number;
    type: ModifierType;
    buttonLabel: string;
    downgradeResults: { 'downgrade': CheckResult }[]
}
declare type Activity = {
    id: string;
    oncePerRound: boolean;
    enabled: boolean;
    fortune?: boolean;
    description: string;
    phase: Phase;
    criticalSuccess?: ActivityResult;
    criticalFailure?: ActivityResult;
    success?: ActivityResult;
    failure?: ActivityResult;
    modifiers?: ActivityModifier[];
    dc: 'control' | 'custom' | number;
    dcAdjustment?: number;
    title: string;
    skills: Partial<Record<Skill, SkillRank>>;
    special?: string;
    requirement?: string;
}

declare type ActivityBonus = {
    value: number
    activity: ActivityID;
}

declare type SkillBonus = {
    value: number;
    skill: Skill;
    activity: ActivityID;
}

declare type Construction = {
    skills: { skill: Skill, proficiencyRank?: SkillRank }[]
    dc: number;
    rp: number;
    stone?: number;
    lumber?: number;
    ore?: number;
    luxuries?: number;
}

declare type StructureID =
    "academy"
    | "alchemy-laboratory"
    | "arcanists-tower"
    | "arena"
    | "bank-vk"
    | "bank"
    | "barracks"
    | "brewery"
    | "bridge-stone"
    | "bridge"
    | "castle-vk"
    | "castle"
    | "cathedral"
    | "cemetery"
    | "construction-yard-vk"
    | "construction-yard"
    | "dump"
    | "embassy"
    | "festival-hall-vk"
    | "festival-hall"
    | "fishing-fleets-vk"
    | "foundry"
    | "garrison-vk"
    | "garrison"
    | "general-store"
    | "gladiatorial-arena"
    | "granary-vk"
    | "granary"
    | "guildhall"
    | "herbalist"
    | "hospital"
    | "houses"
    | "illicit-market"
    | "inn-vk"
    | "inn"
    | "jail"
    | "keep"
    | "library-vk"
    | "library"
    | "lumberyard"
    | "luxury-store"
    | "magic-shop-vk"
    | "magic-shop"
    | "magical-streetlamps"
    | "mansion"
    | "marketplace"
    | "menagerie"
    | "military-academy"
    | "mill"
    | "mint"
    | "monument-vk"
    | "monument"
    | "museum"
    | "noble-villa"
    | "occult-shop-vk"
    | "occult-shop"
    | "opera-house"
    | "orphanage"
    | "palace-vk"
    | "palace"
    | "park"
    | "paved-streets"
    | "pier-vk"
    | "pier"
    | "printing-house"
    | "rubble"
    | "sacred-grove"
    | "secure-warehouse"
    | "sewer-system"
    | "shrine"
    | "smithy-vk"
    | "smithy"
    | "specialized-artisan"
    | "stable"
    | "stockyard"
    | "stonemason"
    | "tannery"
    | "tavern-dive-vk"
    | "tavern-dive"
    | "tavern-luxury-vk"
    | "tavern-luxury"
    | "tavern-popular-vk"
    | "tavern-popular"
    | "tavern-world-class-vk"
    | "tavern-world-class"
    | "temple"
    | "tenement"
    | "theater"
    | "thieves-guild"
    | "town-hall-vk"
    | "town-hall"
    | "trade-shop"
    | "university"
    | "wall-stone"
    | "wall-wooden"
    | "watchtower-stone"
    | "watchtower"
    | "waterfront-vk"
    | "waterfront";
declare type Structure = {
    id: StructureID;
    name: string;
    traits: string[];
    affectsDowntime?: boolean;
    affectsEvents?: boolean;
    leadershipActivityRules?: { value: number }[]
    increaseLeadershipActivities?: boolean;
    enableCapitalInvestment?: boolean;
    unlockActivities?: ActivityID[];
    isBridge?: boolean;
    reducesRuin?: boolean;
    reduceRuinBy?: { value: string, ruin: Ruin | 'any' };
    reducesUnrest?: boolean;
    reduceUnrestBy?: { value: string, moreThanOncePerTurn?: boolean, note?: string };
    lots: number;
    notes?: string;
    increaseResourceDice?: {
        "town"?: number
        "city"?: number
        "metropolis"?: number
    }
    settlementEventRules?: { value: number }[]
    gainRuin?: { value: string, ruin: string, moreThanOncePerTurn: boolean }
    preventItemLevelPenalty?: boolean
    availableItemsRules?: { value: number, group?: string, maximumStacks: number, alwaysStacks?: boolean }[]
    stacksWith?: string;
    activityBonusRules?: ActivityBonus[];
    skillBonusRules?: SkillBonus[];
    level: number;
    construction?: Construction;
    consumptionReduction?: number
    consumptionReductionStacks?: boolean
    ignoreConsumptionReductionOf?: string[]
    upgradeFrom?: string[];
    storage?: Partial<Record<Commodity, number>>
}

type StructureRef = {
    ref: string;
}

declare type StructureActor = {
    flags: {
        "pf2e-kingmaker-tools": {
            "structureData": Structure | StructureRef
        }
    }
    description: string;
    name: string;
    unsetFlag(scope: 'pf2e-kingmaker-tools', key: 'structureData'): Promise<void>
    setFlag(scope: 'pf2e-kingmaker-tools', key: 'structureData', value: Structure | StructureRef): Promise<void>
    update(data: { system?: {details?: {publicNotes?: string}}}): Promise<void>
}
