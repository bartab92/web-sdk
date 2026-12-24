<script lang="ts">
	import { Rectangle, Sprite } from 'pixi-svelte';
	import { FadeContainer } from 'components-pixi';
	import { SECOND } from 'constants-shared/time';

	import { getContext } from '../game/context';

	const context = getContext();
	const showBaseBackground = $derived(context.stateGame.gameType === 'basegame');
	const showFeatureBackground = $derived(context.stateGame.gameType === 'freegame');
	const backgroundLayout = $derived.by(() => {
		const { width, height } = context.stateLayoutDerived.canvasSizes();
		const scale = Math.max(width / 1600, height / 900);
		return { x: width / 2, y: height / 2, width: 1600 * scale, height: 900 * scale };
	});
</script>

<Rectangle {...context.stateLayoutDerived.canvasSizes()} backgroundColor={0x000000} zIndex={-3} />

<FadeContainer show={showBaseBackground} duration={SECOND} zIndex={-2}>
	<Sprite key="themeBackground" anchor={0.5} {...backgroundLayout} />
</FadeContainer>

<FadeContainer show={showFeatureBackground} duration={SECOND} zIndex={-1}>
	<Sprite key="themeFeatureBackground" anchor={0.5} {...backgroundLayout} />
</FadeContainer>
