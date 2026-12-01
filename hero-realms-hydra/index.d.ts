declare class Head {
	isDead: boolean
	imperialCards: number
	totalCards: number

	combat(): number
	health(): number
	isGuard(): boolean
}

declare class Player {
	name: string
	color: string
	hydraHeads: Head[]
}

export declare class State {
	hydraHealth: number
	players: Player[]
	hydraTurn: boolean
	currentPlayerIndex: number

	currentPlayer(): Player
}
