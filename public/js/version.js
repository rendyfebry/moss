// written by tools/stamp.mjs
const V = { audio: 'd5c56cd4', images: '1a263731' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
