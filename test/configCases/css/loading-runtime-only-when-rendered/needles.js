// The brackets keep the needles from matching this test's own source once
// bundled, even after the minifier folds constants and drops comments.
export const GLOBAL_MODULE = /Function[(]\s*["'`]return this["'`]\s*[)]/;
export const GLOBAL_HELPER = /[\w$][.]g\s*=\s*(?:[(]|function)/;
export const CSS_FILENAME_MODULE = /webpack\/runtime\/get css [c]hunk filename/;
export const CSS_FILENAME_HELPER = /[\w$][.]k\s*=/;
