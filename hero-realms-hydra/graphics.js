export function layoutEllipse({
	headHeights,
	viewportWidth,
	viewportHeight,
	bodyWidth,
	bodyHeight,
	headWidth,
	gap,
	topClearance,
}) {
	const dimensions = [viewportWidth, viewportHeight, bodyWidth, bodyHeight, headWidth, gap, topClearance]
	if (
		!Array.isArray(headHeights) ||
		headHeights.length === 0 ||
		!headHeights.every((group) => Array.isArray(group) &&
			group.every((height) => Number.isFinite(height) && height > 0)) ||
		!dimensions.every((value) => Number.isFinite(value) && value >= 0) ||
		viewportWidth === 0 || viewportHeight <= topClearance ||
		bodyWidth === 0 || bodyHeight === 0 || headWidth === 0
	) {
		throw new Error('Invalid ellipse dimensions or head groups')
	}

	const availableHeight = viewportHeight - topClearance
	const bodyScale = Math.min(
		1,
		viewportWidth / (2 * bodyWidth),
		availableHeight / (2 * bodyHeight),
	)
	const scaledBodyWidth = bodyWidth * bodyScale
	const scaledBodyHeight = bodyHeight * bodyScale
	const centerX = viewportWidth / 2
	const centerY = topClearance + availableHeight / 2
	const totalHeads = headHeights.reduce((sum, group) => sum + group.length, 0)
	const tallestHead = Math.max(0, ...headHeights.flat())

	function placeHeads(scale) {
		const width = headWidth * scale
		const height = tallestHead * scale
		const space = gap * scale
		const baseX = Math.SQRT2 * (scaledBodyWidth + width + 2 * space) / 2
		const baseY = Math.SQRT2 * (scaledBodyHeight + height + 2 * space) / 2
		const spacing = Math.hypot(width + space, height + space)
		const nextHead = headHeights.map(() => 0)
		const positions = []
		let ring = 0

		while (positions.length < totalHeads) {
			const radiusX = baseX + ring * spacing
			const radiusY = baseY + ring * spacing
			const angle = Math.asin(Math.min(1, spacing / (2 * Math.min(radiusX, radiusY))))
			const totalSlots = Math.max(1, Math.floor(Math.PI / angle))
			let precedingHeads = 0

			for (let player = 0; player < headHeights.length; player++) {
				const groupSize = headHeights[player].length
				const slots = Math.max(1, Math.floor(totalSlots * groupSize / totalHeads))
				const count = Math.min(groupSize - nextHead[player], slots)
				for (let slot = 0; slot < count; slot++) {
					const theta = -Math.PI + 2 * Math.PI / totalHeads *
						(precedingHeads + groupSize / 2 +
							groupSize * (slot - (count - 1) / 2) / slots)
					const cos = Math.cos(theta)
					const sin = Math.sin(theta)
					const distance = radiusX * radiusY / Math.hypot(radiusY * cos, radiusX * sin)
					const x = distance * cos
					const y = distance * sin
					const overlaps = positions.some((position) =>
						Math.abs(position.x - x) < width + space &&
						Math.abs(position.y - y) < height + space,
					)
					if (!overlaps) {
						const index = nextHead[player]++
						positions.push({ player, index, ring, x, y })
					}
				}
				precedingHeads += groupSize
			}
			ring++
		}
		return positions
	}

	let scale = 1
	let positions = placeHeads(scale)
	while (positions.some((position) =>
		centerX + position.x - headWidth * scale / 2 < 0 ||
		centerX + position.x + headWidth * scale / 2 > viewportWidth ||
		centerY + position.y - headHeights[position.player][position.index] * scale / 2 < topClearance ||
		centerY + position.y + headHeights[position.player][position.index] * scale / 2 > viewportHeight
	)) {
		scale *= 0.8
		positions = placeHeads(scale)
	}

	return {
		width: viewportWidth,
		height: viewportHeight,
		centerY,
		scale,
		bodyScale,
		heads: positions.map((position) => ({
			player: position.player,
			index: position.index,
			ring: position.ring,
			x: centerX + position.x - headWidth * scale / 2,
			y: centerY + position.y - headHeights[position.player][position.index] * scale / 2,
		})),
	}
}
