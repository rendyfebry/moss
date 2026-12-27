// written by tools/stamp.mjs
const V = { audio: '261e8696', images: 'b7e2f002' };
export const berkas = f => f + '?v=' + V[f.split('/')[0]];
