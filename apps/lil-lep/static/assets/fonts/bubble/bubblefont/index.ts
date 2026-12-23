import { Assets, Rectangle, Texture } from 'pixi.js';

export type GangsterCharMap = Record<string, Texture>;

// Normalized grid layout matching your 5-column, 6-row A-Z image
// Adjust these cell ratios if you crop or pack the PNG into a tight grid.
const COLS = 5;
const ROWS = 6;
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

let cachedSheet: Texture | null = null;
let cachedGlyphs: GangsterCharMap | null = null;

export interface LoadGangsterFontOptions {
	src?: string;
	/** Optional pixel inset to trim transparent/white padding around each letter */
	paddingX?: number;
	paddingY?: number;
}

/**
 * Loads the gangster A-Z PNG and slices it into individual PixiJS Textures.
 */
export async function loadGangsterFont(
	options: LoadGangsterFontOptions = {}
): Promise<GangsterCharMap> {
	if (cachedGlyphs) return cachedGlyphs;

	const src = options.src ?? '/assets/fonts/gangster-alpha.png';
	const paddingX = options.paddingX ?? 0;
	const paddingY = options.paddingY ?? 0;

	const baseTexture = (await Assets.load(src)) as Texture;
	cachedSheet = baseTexture;

	const cellW = baseTexture.width / COLS;
	const cellH = baseTexture.height / ROWS;
	const glyphs: GangsterCharMap = {};

	for (let i = 0; i < LETTERS.length; i++) {
		const char = LETTERS[i];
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
 * Returns the sliced textures for each character in a word or phrase.
 */
export function getWordTextures(
	text: string,
	glyphs: GangsterCharMap
): (Texture | null)[] {
	return text
		.toUpperCase()
		.split('')
		.map((char) => (char === ' ' ? null : (glyphs[char] ?? null)));
}

/**
 * Clears cached textures when tearing down the scene.
 */
export function destroyGangsterFont(): void {
	if (cachedGlyphs) {
		Object.values(cachedGlyphs).forEach((tex) => tex.destroy(false));
		cachedGlyphs = null;
	}
	cachedSheet = null;
}

export { default as GangsterText } from './GangsterText.svelte';
