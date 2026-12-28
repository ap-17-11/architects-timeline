// Parts of two libraries that need compiling: ascii.rest (contour map) and Liquid Glass.
import * as contour from '../refs/ascii/src/pieces/contour-map';
import { mount } from '../refs/ascii/src/mount';
import { getGlassEngine } from '../refs/liquid-glass/src/components/liquid-glass/engine';
export const contours = (el: HTMLElement) => mount(el, contour as any);
export { getGlassEngine };
