<script lang="ts" module>
	export type EmitterEventBoardFrame =
		| { type: 'boardFrameGlowShow' }
		| { type: 'boardFrameGlowHide' };
</script>

<script lang="ts">
	import { Sprite } from 'pixi-svelte';
	import { FadeContainer } from 'components-pixi';

	import { getContext } from '../game/context';

	const context = getContext();
	const SPRITE_SCALE = { width: 1.25, height: 0.72 };
	const POSITION_ADJUSTMENT = 1.01;

	let showGlow = $state(false);

	context.eventEmitter.subscribeOnMount({
		boardFrameGlowShow: () => (showGlow = true),
		boardFrameGlowHide: () => (showGlow = false),
	});
</script>

<Sprite
	key="themeBoardFrame"
	anchor={0.5}
	x={context.stateGameDerived.boardLayout().x * POSITION_ADJUSTMENT}
	y={context.stateGameDerived.boardLayout().y * POSITION_ADJUSTMENT}
	width={context.stateGameDerived.boardLayout().width * SPRITE_SCALE.width}
	height={context.stateGameDerived.boardLayout().width * SPRITE_SCALE.height}
/>

<FadeContainer show={showGlow} duration={0.25} zIndex={1}>
	<Sprite
		key="themeBoardFrame"
		anchor={0.5}
		x={context.stateGameDerived.boardLayout().x * POSITION_ADJUSTMENT}
		y={context.stateGameDerived.boardLayout().y * POSITION_ADJUSTMENT}
		width={context.stateGameDerived.boardLayout().width * SPRITE_SCALE.width}
		height={context.stateGameDerived.boardLayout().width * SPRITE_SCALE.height}
		tint={0xc6ffc9}
		alpha={0.45}
	/>
</FadeContainer>
