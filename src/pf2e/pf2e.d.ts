/// <reference path="./foundry.d.ts" />

declare type ItemTypes = {
    feat: FeatPF2e[]
}

declare class ActorPF2e extends Actor {
    itemTypes?: ItemTypes
}

declare class CreaturePF2e extends ActorPF2e {
}

declare type Ownership = 0 | 1 | 2 | 3 // 3 - owner
declare class CharacterPF2e extends CreaturePF2e {
    name: string
    class: ClassPf2e;
    ownership: Record<string, Ownership> // map by user id
}

declare class ClassPf2e {
    name: string
}
declare class ItemPF2e extends Item {
    slug: string;
}

declare class FeatPF2e extends ItemPF2e {
}

declare interface Game {
    pf2e: PF2eModule;
    user: UserPF2e;
}

declare interface Flags {
    pf2e: Record<string, any>
}
declare class UserPF2e extends User {

}

declare type PF2eModule = {
    ElementalBlast: typeof ElementalBlast;
}

declare class ElementalBlast {
    constructor(actor: ActorPF2e)

    attack(any): Promise<any>;

    damage(any): Promise<any>;

    configs: ElementalBlastConfig[]
    infusion?: ElementalBlastInfusion
}
declare type ElementalBlastInfusion  = {
    traits: Record<string, Array<string>>
}

declare type KineticistElement = 'fire' | 'earth';
declare type KineticistDamageType = {
    value: DamageType;
    label: string;
    selected: boolean;
};

declare type ElementalBlastConfig = {
    element: KineticistElement;
    label: string;
    dieFaces: number;
    damageTypes: KineticistDamageType[],
    actionCost: 1 | 2
}

declare type DamageType = 'fire' | 'bludgeoning' | 'piercing' | 'slashing';