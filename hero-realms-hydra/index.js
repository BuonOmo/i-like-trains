class Head {
	constructor() {
		this.isDead = false
		this.imperialCards = 0
		this.totalCards = 1
	}

	combat() {
		return this.totalCards
	}

	health() {
		return 4 + this.imperialCards * 2
	}

	isGuard() {
		return this.imperialCards > 0
	}
}

class Player {
	constructor(name = '', color = '') {
		this.name = name
		this.color = color
		this.hydraHeads = []
	}

	largestHead() {
		if (this.hydraHeads.length === 0) {
			return null
		}
		return this.hydraHeads.reduce((largest, head) => {
			if (head.totalCards > largest.totalCards) {
				return head
			}
			return largest
		}, this.hydraHeads[0])
	}

	headsAlive() {
		return this.hydraHeads.filter((head) => !head.isDead)
	}
}

export class State {
	constructor() {
		this.hydraHealth = 0
		this.players = []
		this.hydraTurn = false
		this.currentPlayerIndex = 0
	}

	currentPlayer() {
		return this.players[this.currentPlayerIndex]
	}
}

function createState(playerInformations) {
	const state = new State()
	for (const info of playerInformations) {
		const player = new Player(info.name, info.color)
		state.players.push(player)
	}
	return state
}

export function playHydraTurn(state, faction) {
	const player = state.currentPlayer()
	if (!player) {
		throw new Error('Cannot play a Hydra turn without a current player')
	}

	const heads = player.headsAlive()
	let affectedHead

	if (faction === 'necros') {
		affectedHead = new Head()
		player.hydraHeads.push(affectedHead)
	} else {
		if (heads.length === 0) {
			return {
				combat: 0,
				todo: 'sacrifice the last market card',
			}
		}

		affectedHead = heads.reduce((largest, head) =>
			head.totalCards > largest.totalCards ? head : largest,
		)
		affectedHead.totalCards += 1
	}

	for (const head of heads) {
		if (head !== affectedHead) {
			head.totalCards += 1
		}
	}

	switch (faction) {
		case 'imperial':
			affectedHead.imperialCards += 1
			state.hydraHealth += affectedHead.totalCards
			break
		case 'guild':
			affectedHead.totalCards += 1
			break
		case 'necros':
			break
		case 'wild':
			// TODO: indicate player that they must discard two cards.
			break
		default:
			throw new Error(`Unknown faction: ${faction}`)
	}

	const combat = heads.reduce((sum, head) => sum + head.combat(), 0)

	return {
		combat,
		todo: faction === 'wild' ? 'discard two cards' : null,
	}
}
