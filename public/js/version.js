// written by tools/stamp.mjs
const V = { audio: '383e7cda', images: '34adee4c' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
