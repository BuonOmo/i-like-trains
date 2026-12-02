export declare class Head {
	isDead: boolean
	imperialCards: number
	totalCards: number

	constructor()
	combat(): number
	health(): number
	isGuard(): boolean
}

export declare class Player {
	name: string
	color: string
	hydraHeads: Head[]

	constructor(name?: string, color?: string)
	largestHead(): Head | null
	headsAlive(): Head[]
}

export declare class State {
	hydraHealth: number
	players: Player[]
	hydraTurn: boolean
	currentPlayerIndex: number

	constructor()
	currentPlayer(): Player
}

export type Faction = 'guild' | 'imperial' | 'necros' | 'wild'

export declare function createState(players: { name: string; color: string }[]): State
export declare function playHydraTurn(
	state: State,
	faction: Faction,
	chosenHead?: Head,
): { combat: number; todo: string | null }
