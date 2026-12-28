// written by tools/stamp.mjs
const V = { audio: 'd447eadc', images: '7f79da08' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
