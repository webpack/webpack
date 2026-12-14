const value: string = "from-loader";

export default value;

// a side effect, so a minimizer keeps code a source map can point into
global.loaderSourceMapValue = value;
