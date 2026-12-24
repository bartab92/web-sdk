<script lang="ts">
	import { Container, Rectangle, Sprite } from 'pixi-svelte';
	import { FadeContainer, LoadingProgress } from 'components-pixi';
	import { MainContainer } from 'components-layout';

	import { getContext } from '../game/context';
	import TransitionAnimation from './TransitionAnimation.svelte';
	import PressToContinue from './PressToContinue.svelte';

	type Props = {
		onloaded: () => void;
	};

	const props: Props = $props();
	const context = getContext();

	let loadingType = $state<'start' | 'transition'>('start');
</script>

<!-- logo and loading progress -->
<FadeContainer show={loadingType === 'start'}>
	<MainContainer>
		<Container
			x={context.stateLayoutDerived.mainLayout().width * 0.5}
			y={context.stateLayoutDerived.mainLayout().height * 0.5}
		>
			<Sprite key="themeLogo" anchor={0.5} width={480} height={158} />
			{#if !context.stateApp.loaded}
				<LoadingProgress y={250} width={1967 * 0.2} height={346 * 0.2}>
					{#snippet background(sizes)}
						<Rectangle
							{...sizes}
							borderRadius={16}
							backgroundColor={0x04180e}
							borderColor={0xd8ad3d}
							borderWidth={5}
						/>
					{/snippet}
					{#snippet progress(sizes)}
						<Rectangle {...sizes} borderRadius={12} backgroundColor={0x24a756} />
					{/snippet}
					{#snippet frame(sizes)}
						<Rectangle
							{...sizes}
							borderRadius={16}
							backgroundAlpha={0}
							borderColor={0xffe184}
							borderWidth={3}
						/>
					{/snippet}
				</LoadingProgress>
			{/if}
		</Container>
	</MainContainer>
</FadeContainer>

<!-- press to continue -->
<FadeContainer show={loadingType === 'start' && context.stateApp.loaded}>
	<PressToContinue onpress={() => (loadingType = 'transition')} />
</FadeContainer>

<!-- transition between the loading screen and the game -->
<FadeContainer show={loadingType === 'transition'}>
	<TransitionAnimation oncomplete={props.onloaded} />
</FadeContainer>

<div class="production-logo-backdrop" aria-hidden="true"></div>
<img
	class="production-logo"
	src="/static/assets/theme/art/sandy-cheeks-productions.gif"
	alt="Sandy-Cheeks Productions"
	draggable="false"
/>

<style>
	.production-logo-backdrop,
	.production-logo {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100vh;
	}

	.production-logo-backdrop {
		z-index: 1;
		background: #000;
	}

	.production-logo {
		z-index: 2;
		object-fit: contain;
		pointer-events: none;
	}
</style>
