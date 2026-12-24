<script lang="ts">
	import { Sprite } from 'pixi-svelte';

	import { getContext } from '../game/context';

	const context = getContext();
	const canvasSizes = $derived(context.stateLayoutDerived.canvasSizes());
	const width = $derived(
		Math.min(context.stateLayoutDerived.isStacked() ? 150 : 185, canvasSizes.width * 0.2),
	);
	const height = $derived(width * (430 / 360));
</script>

<Sprite
	key="themeMascot"
	x={16}
	y={canvasSizes.height - 14}
	anchor={{ x: 0, y: 1 }}
	{width}
	{height}
/>
