export class Head {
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

export class Player {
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

export function createState(playerInformations) {
	const state = new State()
	state.hydraHealth = playerInformations.length * 40
	for (const info of playerInformations) {
		const player = new Player(info.name, info.color)
		player.hydraHeads.push(new Head())
		state.players.push(player)
	}
	return state
}

export function playHydraTurn(state, faction, chosenHead) {
	if (!['guild', 'imperial', 'necros', 'wild'].includes(faction)) {
		throw new Error(`Unknown faction: ${faction}`)
	}

	const player = state.currentPlayer()
	if (!player) {
		throw new Error('Cannot play a Hydra turn without a current player')
	}

	const heads = player.headsAlive()
	if (
		chosenHead &&
		(!heads.includes(chosenHead) ||
			chosenHead.totalCards !==
				Math.max(...heads.map((head) => head.totalCards)))
	) {
		throw new Error('The chosen head must be a living head with the most cards')
	}
	let affectedHead
	let todo

	if (heads.length > 0) {
		affectedHead =
			chosenHead ||
			heads.reduce((largest, head) =>
				head.totalCards > largest.totalCards ? head : largest,
			)
		if (faction !== 'necros') {
			affectedHead.totalCards += 1
		}
	} else if (faction !== 'necros') {
		todo = 'sacrifice the last market card'
	}

	for (const head of heads) {
		if (head !== affectedHead) {
			head.totalCards += 1
		}
	}

	if (affectedHead || faction === 'necros') {
		switch (faction) {
			case 'imperial':
				affectedHead.imperialCards += 1
				state.hydraHealth += affectedHead.totalCards
				break
			case 'guild':
				affectedHead.totalCards += 1
				break
			case 'necros':
				player.hydraHeads.push(affectedHead)
				break
			case 'wild':
				if (todo)
					throw new Error('Cannot discard cards when there are no heads alive')
				todo = 'discard two cards'
				break
		}
	}

	const combat = player
		.headsAlive()
		.reduce((sum, head) => sum + head.combat(), 0)
	const destroyedHeads = player.hydraHeads.filter((head) => head.isDead)
	const livingHeads = player.hydraHeads.filter((head) => !head.isDead)
	player.hydraHeads.splice(0, player.hydraHeads.length, ...livingHeads)
	for (let i = 0; i < destroyedHeads.length * 2; i += 1) {
		player.hydraHeads.push(new Head())
	}

	return {
		combat,
		todo,
	}
}
