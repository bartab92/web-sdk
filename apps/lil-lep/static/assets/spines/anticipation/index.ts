

import img from './anticipation.webp?raw';
import rawAtlas from './anticipation.atlas?raw';
import spine from './anticipation.json?raw';

export default createAsset({ img, rawAtlas, spine });

function createAsset(arg0: { img: string; rawAtlas: string; spine: string; }) {
    return arg0;
}
