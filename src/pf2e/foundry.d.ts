declare var foundry: Foundry;

declare type Foundry = {
    applications: Applications
    utils: Utils;
}

declare type Utils = {
    deepClone<T>(T): T;
}
declare type Applications = {
    api: Api
}

declare type Api = {
    DialogV2: typeof DialogV2
}

declare class DialogV2 {
    constructor(data: DialogData)

    render(flavor: { force?: boolean }): Promise<void>

    static confirm<T>(DialogData): Promise<T>
}

declare type DialogData = {
    window: { title: string },
    content: string,
    buttons: any,
    submit: (result: any) => void,
};

declare class Game {
    canvas: Canvas;
    actors: Actor[];
    i18n: Localization;
    userId: string;
}

declare class Actor extends BaseActor {
}

declare class Item {

}

declare type KingdomApp = {
    id: 'kingdom-app'
    getKingdom: () => Kingdom
}

declare type OtherApp = {
    id: Exclude<'kingdom-app', string>;
}

declare type App = KingdomApp | OtherApp;

declare class BaseActor {
    flags: Record<string, Record<string, any>>;
}

declare class Canvas {
    mousePosition: { x: number, y: number };
}

declare class Color {
    static fromRGB([r, g, b]: [number, number, number]): Color
}

declare var game: Game;

declare type UI = {
    notifications: {
        warn: (msg: string) => void
        info: (msg: string) => void
    }
}
declare var ui: UI;

declare type MacroData = {
    type: 'script';
    folder: string;
    name: string;
    flags: Record<string, Record<string, any>>
    command: string;
}

declare class Macro extends BaseMacro {
    readonly link: string;
    readonly name: string;

    static create(data: Partial<MacroData>[]): Promise<Macro[]>
}

declare class BaseMacro extends FoundryDocument<BaseMacro> {
}

declare class Folder extends BaseFolder {
    readonly link: string;
    readonly id: string;

    static create(data: Partial<BaseFolder>): Promise<Folder>
}

declare class BaseFolder extends FoundryDocument<BaseFolder> {
    name: string;
    type: string;
    flags: Record<string, Record<string, any>>
}

declare class FoundryDocument<T> extends DataModel {
    delete(): Promise<void>;

    update(data: Partial<T>): Promise<FoundryDocument<T>>;

    setFlag(scope: string, key: string, value: any): Promise<FoundryDocument<T>>

    getFlag(scope: string, key: string): any;
}

declare class DataModel {
}

declare class WorldCollection<T> {
    contents: T[]
}

declare class Macros extends WorldCollection<Macro> {
    static instance: Macros;
}

declare class Folders extends WorldCollection<Folder> {
    static instance: Folders;
}

declare class Roll {
    static name: string;
}

declare class DamageRoll extends Roll {
    constructor(string);
    evaluateSync();
    toMessage(any)
}

declare var CONFIG: {
    Dice: CONFIG_Dice
}

declare type CONFIG_Dice = {
    readonly name: string;
    rolls: (typeof Roll)[]
}

declare class Localization {
    localize(string): string;
}

declare class Hooks {
    static on(even: 'preCreateChatMessage', cb: (ChatMessage) => void): string

    static off(event: string, id: string);
}

declare class ChatMessage {
    author: User
    user: User
    speaker: {};
    isDamageRoll: boolean
    rolls: ChatRoll[]
    flags: Record<string, Record<string, any>>
}

declare class ChatRoll {
    total: number;
    dice: Die[]
}

declare type DieResult = {
    result: number
}
declare class Die {
    results: DieResult[]
    faces: number
}
declare class User {
    id: string
}

declare var $: any;