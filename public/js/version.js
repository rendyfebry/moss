// written by tools/stamp.mjs
const V = { audio: 'd8961a4f', images: 'e412a281' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
