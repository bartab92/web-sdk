<script lang="ts" module>
	export type EmitterEventGlobalMultiplier =
		| { type: 'globalMultiplierShow' }
		| { type: 'globalMultiplierHide' }
		| { type: 'globalMultiplierUpdate'; multiplier: number };
</script>

<script lang="ts">
	import { BitmapText, Container, Sprite } from 'pixi-svelte';
	import { FadeContainer } from 'components-pixi';
	import { waitForTimeout } from 'utils-shared/wait';

	import BoardContainer from './BoardContainer.svelte';
	import { getContext } from '../game/context';
	import { SYMBOL_SIZE } from '../game/constants';

	const PANEL_WIDTH = SYMBOL_SIZE * 1.8;
	const PANEL_HEIGHT = PANEL_WIDTH * (150 / 360);
	const context = getContext();
	const scale = $derived(context.stateLayoutDerived.isStacked() ? 1.28 : 1);
	const desktopPosition = $derived({
		x: context.stateGameDerived.boardLayout().width - PANEL_WIDTH * 1.3,
		y: -SYMBOL_SIZE * 0.47,
	});
	const portraitPosition = $derived({
		x: context.stateGameDerived.boardLayout().width - PANEL_WIDTH * 1.5,
		y: -SYMBOL_SIZE * 0.55,
	});
	const position = $derived(
		context.stateLayoutDerived.isStacked() ? portraitPosition : desktopPosition,
	);

	let show = $state(false);
	let multiplier = $state(1);

	context.eventEmitter.subscribeOnMount({
		globalMultiplierShow: () => (show = true),
		globalMultiplierHide: () => (show = false),
		globalMultiplierUpdate: async (emitterEvent) => {
			const resetting = emitterEvent.multiplier === 1 && multiplier !== 1;
			const increasing = emitterEvent.multiplier > multiplier;

			if (resetting) {
				await waitForTimeout(300);
				context.eventEmitter.broadcast({ type: 'soundOnce', name: 'sfx_multiplier_reset' });
			}

			if (increasing) {
				context.eventEmitter.broadcast({ type: 'soundOnce', name: 'sfx_multiplier_update' });
			}

			if (emitterEvent.multiplier !== multiplier) {
				multiplier = emitterEvent.multiplier;
				await waitForTimeout(350);
			}
		},
	});
</script>

<FadeContainer {show}>
	<BoardContainer>
		<Container {...position} {scale}>
			<Sprite key="themeMultiplierPanel" anchor={0.5} width={PANEL_WIDTH} height={PANEL_HEIGHT} />
			<BitmapText
				anchor={0.5}
				text={`${multiplier}×`}
				style={{
					fontFamily: 'gold',
					fontSize: SYMBOL_SIZE * 0.38,
				}}
			/>
		</Container>
	</BoardContainer>
</FadeContainer>
