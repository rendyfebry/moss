// written by tools/stamp.mjs
const V = { audio: '1bf10a41', images: '34adee4c' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
