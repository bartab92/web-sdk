<script lang="ts">
	import type { Snippet } from 'svelte';

	import { Container, Sprite } from 'pixi-svelte';

	import { getContext } from '../game/context';

	type Props = {
		animationMap: {
			intro:
				| 'big_win_intro'
				| 'epic_win_intro'
				| 'max_win_intro'
				| 'mega_win_intro'
				| 'super_win_intro';
			idle: 'big_win_idle' | 'epic_win_idle' | 'max_win_idle' | 'mega_win_idle' | 'super_win_idle';
			outro: 'big_win_exit' | 'epic_win_exit' | 'max_win_exit' | 'mega_win_exit' | 'super_win_exit';
		};
		children: Snippet;
	};

	const props: Props = $props();
	const context = getContext();
</script>

<Container>
	<Sprite
		key="themeWinPanel"
		anchor={0.5}
		width={context.stateGameDerived.boardLayout().width}
		height={context.stateGameDerived.boardLayout().width * 0.6}
	/>
	{@render props.children()}
</Container>
