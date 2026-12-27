// written by tools/stamp.mjs
const V = { audio: '10ccde42', images: '34adee4c' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
