// written by tools/stamp.mjs
const V = { audio: '802679a0', images: 'ea63e0ef' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
