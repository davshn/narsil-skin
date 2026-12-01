// What a person's scene must pass before it is drawn. It imports nothing, so the make-theme skill's script reads it too.

// the most characters a scene may hold, as the Backdrop's Svg takes it
export const SCENE_MAX = 131072

// What the Backdrop refuses in a scene, by its documented rules, and what could run or reach outside it: a script, an
// event handler, a javascript: address, and a character reference, which could spell any of the others unseen
const REFUSED = /<image|feImage|foreignObject|<script|javascript:|[\s"']on[a-z]+\s*=|&#|data:|base64|@import|@font-face|image-set\(|<!DOCTYPE|<!ENTITY|CDATA|<\?|\\|href\s*=\s*["'](?!#)|url\(\s*["']?(?!#)/i
export const sceneTaken = (svg: string) => svg.length <= SCENE_MAX && /^\s*<svg[\s>]/.test(svg) && !REFUSED.test(svg)
