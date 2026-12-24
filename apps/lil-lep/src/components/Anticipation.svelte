<script lang="ts">
	import { Container, Sprite } from 'pixi-svelte';

	import { getContext } from '../game/context';
	import type { Reel } from '../game/stateGame.svelte';
	import { REEL_PADDING, SYMBOL_SIZE } from '../game/constants';

	type Props = {
		reel: Reel;
		oncomplete: () => void;
	};

	const props: Props = $props();
	const context = getContext();

	$effect(() => {
		if (props.reel.reelState.motion !== 'stopped') return;

		const timer = setTimeout(props.oncomplete, 450);
		return () => clearTimeout(timer);
	});
</script>

<Container
	x={context.stateGameDerived.boardLayout().x -
		context.stateGameDerived.boardLayout().width * 0.5 +
		(props.reel.reelIndex + REEL_PADDING) * SYMBOL_SIZE}
	y={context.stateGameDerived.boardLayout().y - SYMBOL_SIZE * 0.06}
>
	<Sprite
		key="themeBurst"
		anchor={0.5}
		alpha={0.45}
		width={SYMBOL_SIZE * 0.72}
		height={SYMBOL_SIZE * 1.35}
	/>
</Container>
