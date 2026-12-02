import { PT_TEXTOS_LOTE_08 } from './textos-base-lote-08.js';
import { PT_TEXTOS_LOTE_01 } from './textos-base-lote-01.js';
/** Um texto por ID; questões e simulados recuperam o mesmo registro. */
export const PT_TEXTOS_BASE = Object.freeze({...PT_TEXTOS_LOTE_01,...PT_TEXTOS_LOTE_08});
export const getTextoBase = id => typeof id==='string' && Object.hasOwn(PT_TEXTOS_BASE,id) ? PT_TEXTOS_BASE[id] : null;
