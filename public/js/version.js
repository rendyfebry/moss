// written by tools/stamp.mjs
const V = { audio: 'db694f3f', images: '34adee4c' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
