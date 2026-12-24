<script lang="ts">
	import { setContext, type Snippet } from 'svelte';

	import { stateUi } from 'state-shared';

	import UIDefault from './UIDefault.svelte';
	import UIReplay from './UIReplay.svelte';
	import { UI_THEME_CONTEXT, type UiTheme } from '../uiTheme';

	type Props = {
		gameName: Snippet;
		logo: Snippet;
		theme?: UiTheme;
	};

	const props: Props = $props();
	setContext(UI_THEME_CONTEXT, props.theme);

	const UI_COMPONENT_MAP = {
		default: UIDefault,
		replay: UIReplay,
	};

	const UIComponent = $derived(UI_COMPONENT_MAP[stateUi.config.mode]);
</script>

<UIComponent>
	{#snippet gameName()}
		{@render props.gameName()}
	{/snippet}

	{#snippet logo()}
		{@render props.logo()}
	{/snippet}
</UIComponent>
