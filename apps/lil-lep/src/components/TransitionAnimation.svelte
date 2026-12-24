<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { Sprite } from 'pixi-svelte';
	import { getContext } from '../game/context';

	type Props = {
		oncomplete: () => void;
	};

	const props: Props = $props();
	const context = getContext();
	let timer: ReturnType<typeof setTimeout> | undefined;

	onMount(() => {
		timer = setTimeout(props.oncomplete, 650);
	});

	onDestroy(() => {
		if (timer) clearTimeout(timer);
	});
</script>

<Sprite
	key="themeTransition"
	anchor={0.5}
	x={context.stateLayoutDerived.canvasSizes().width * 0.5}
	y={context.stateLayoutDerived.canvasSizes().height * 0.5}
	width={context.stateLayoutDerived.canvasSizes().width * 0.9}
	height={context.stateLayoutDerived.canvasSizes().height * 0.9}
/>
