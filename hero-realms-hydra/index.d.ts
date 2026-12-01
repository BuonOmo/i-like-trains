declare class Head {
	isDead: boolean
	imperialCards: number
	totalCards: number

	constructor()
	combat(): number
	health(): number
	isGuard(): boolean
}

declare class Player {
	name: string
	color: string
	hydraHeads: Head[]

	constructor(name?: string, color?: string)
}

export declare class State {
	hydraHealth: number
	players: Player[]
	hydraTurn: boolean
	currentPlayerIndex: number

	constructor()
	currentPlayer(): Player
}

type Faction = 'guild' | 'imperial' | 'necros' | 'wild'

export declare function playHydraTurn(state: State, faction: Faction): void
