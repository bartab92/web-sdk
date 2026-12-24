export type AssetSpec = {
	type: 'spine' | 'sprites' | 'sprite' | 'spriteSheet' | 'font' | 'audio';
	src: string | { atlas: string; skeleton: string; scale?: number };
	preload?: boolean;
};

export function createAsset<T extends AssetSpec>(img: string, rawAtlas: string, spec: T): T {
	return spec;
};