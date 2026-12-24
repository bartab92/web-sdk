<script lang="ts" module>
	import { Rectangle, type RectangleProps } from 'pixi-svelte';

	export type Props = RectangleProps;
</script>

<script lang="ts">
	import { getUiTheme } from '../uiTheme';

	const props: Props = $props();
	const theme = getUiTheme();
</script>

<Rectangle
	borderRadius={50}
	{...props}
	backgroundColor={props.backgroundColor ?? theme?.buttonBackground}
	borderColor={props.borderColor ?? theme?.buttonBorder}
	borderWidth={props.borderWidth ?? theme?.buttonBorderWidth}
/>
