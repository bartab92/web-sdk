/// <reference types="vite/client" />

declare module '*.webp' {
	const src: string;
	export default src;
}

declare module '*.atlas?raw' {
	const src: string;
	export default src;
}

declare module '*.json' {
	const src: any;
	export default src;
}