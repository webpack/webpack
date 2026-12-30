import assign from 'core-js-pure/es/object/assign';
import { ONE as FIRST } from './constants.js';

export function twice(value) {
	return assign({ value: 0 }, { value: value * 2 * FIRST }).value;
}
