export default {
	pressToContinueText: {
		type: 'sprites',
		src: new URL('../../assets/sprites/pressToContinueText/MM_pressanywhere.json', import.meta.url)
			.href,
		preload: true,
	},
	themeBackground: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-background.jpg', import.meta.url).href,
		preload: true,
	},
	themeFeatureBackground: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-feature-background.jpg', import.meta.url).href,
		preload: true,
	},
	themeLogo: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-logo.jpg', import.meta.url).href,
		preload: true,
	},
	themeBoardFrame: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-board-frame.png', import.meta.url).href,
	},
	themeWinFrame: {
		type: 'sprite',
		src: new URL('../../assets/theme/lil-lep-win-frame.svg', import.meta.url).href,
	},
	themeFeaturePanel: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-feature-panel.jpg', import.meta.url).href,
	},
	themeWinPanel: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-win-panel.jpg', import.meta.url).href,
	},
	themeMultiplierPanel: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-multiplier-panel.jpg', import.meta.url).href,
	},
	themeTransition: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-transition.jpg', import.meta.url).href,
	},
	themeMascot: {
		type: 'sprite',
		src: new URL('../../assets/theme/art/lil-lep-mascot.png', import.meta.url).href,
	},
	themeBurst: {
		type: 'sprite',
		src: new URL('../../assets/theme/lil-lep-burst.svg', import.meta.url).href,
	},
	themeSymbols: {
		type: 'sprites',
		src: new URL('../../assets/theme/lil-lep-symbols.json', import.meta.url).href,
	},
	goldFont: {
		type: 'font',
		src: new URL('../../assets/fonts/bubble/bubblefont/lil_lep_font.xml', import.meta.url).href,
	},
	goldBlur: {
		type: 'font',
		src: new URL('../../assets/fonts/bubble/bubblefont/lil_lep_font.xml', import.meta.url).href,
	},
	silverFont: {
		type: 'font',
		src: new URL('../../assets/fonts/bubble/bubblefont/lil_lep_font.xml', import.meta.url).href,
	},
	purpleFont: {
		type: 'font',
		src: new URL('../../assets/fonts/bubble/bubblefont/lil_lep_font.xml', import.meta.url).href,
	},
	freeSpins: {
		type: 'sprites',
		src: new URL('../../assets/sprites/freeSpins/freeSpins.json', import.meta.url).href,
	},
	winSmall: {
		type: 'sprites',
		src: new URL('../../assets/sprites/winSmall/MM_Localisation_winsmall.json', import.meta.url)
			.href,
	},
	coins: {
		type: 'spriteSheet',
		src: new URL('../../assets/theme/lil-lep-coins.json', import.meta.url).href,
	},
	sound: {
		type: 'audio',
		src: new URL('../../assets/audio/sounds.json', import.meta.url).href,
		preload: true,
	},
} as const;
