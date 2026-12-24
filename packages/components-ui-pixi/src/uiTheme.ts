import { getContext } from 'svelte';

export type UiTheme = {
	buttonBackground?: number;
	buttonLightBackground?: number;
	buttonBorder?: number;
	buttonBorderWidth?: number;
	activeBorder?: number;
	buttonText?: number;
	buttonLightText?: number;
	disabledBackground?: number;
	labelText?: number;
};

export const UI_THEME_CONTEXT = Symbol('components-ui-pixi-theme');

export const getUiTheme = () => getContext<UiTheme | undefined>(UI_THEME_CONTEXT);
