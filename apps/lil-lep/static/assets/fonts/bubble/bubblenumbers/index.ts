import { Assets, Rectangle, Texture } from 'pixi.js';

export type GangsterNumberMap = Record<string, Texture>;

// Normalized grid layout matching a 5-column, 2-row 0-9 sprite sheet
const COLS = 5;
const ROWS = 2;
const DIGITS = '0123456789';

let cachedSheet: Texture | null = null;
let cachedGlyphs: GangsterNumberMap | null = null;

export interface LoadGangsterNumbersOptions {
	src?: string;
	/** Optional pixel inset to trim transparent/white padding around each digit */
	paddingX?: number;
	paddingY?: number;
}

/**
 * Loads the gangster 0-9 PNG and slices it into individual PixiJS Textures.
 */
export async function loadGangsterNumbers(
	options: LoadGangsterNumbersOptions = {}
): Promise<GangsterNumberMap> {
	if (cachedGlyphs) return cachedGlyphs;

	const src = options.src ?? '/assets/fonts/gangster-numbers.png';
	const paddingX = options.paddingX ?? 0;
	const paddingY = options.paddingY ?? 0;

	const baseTexture = (await Assets.load(src)) as Texture;
	cachedSheet = baseTexture;

	const cellW = baseTexture.width / COLS;
	const cellH = baseTexture.height / ROWS;
	const glyphs: GangsterNumberMap = {};

	for (let i = 0; i < DIGITS.length; i++) {
		const char = DIGITS[i];
		const col = i % COLS;
		const row = Math.floor(i / COLS);

		const x = col * cellW + paddingX;
		const y = row * cellH + paddingY;
		const w = Math.max(1, cellW - paddingX * 2);
		const h = Math.max(1, cellH - paddingY * 2);

		const frame = new Rectangle(x, y, w, h);

		glyphs[char] = new Texture({
			source: baseTexture.source,
			frame,
		});
	}

	cachedGlyphs = glyphs;
	return glyphs;
}

/**
 * Returns the sliced textures for each digit in a number or string.
 */
export function getNumberTextures(
	value: string | number,
	glyphs: GangsterNumberMap
): (Texture | null)[] {
	return String(value)
		.split('')
		.map((char) => (char === ' ' ? null : (glyphs[char] ?? null)));
}

/**
 * Clears cached textures when tearing down the scene.
 */
export function destroyGangsterNumbers(): void {
	if (cachedGlyphs) {
		Object.values(cachedGlyphs).forEach((tex) => tex.destroy(false));
		cachedGlyphs = null;
	}
	cachedSheet = null;
}

export { default as GangsterNumberText } from './GangsterNumberText.svelte';
