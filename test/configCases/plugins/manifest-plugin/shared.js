import "./shared.css";

// a side effect, so a minimizer keeps code a source map can point into
function doSomething() {
	self.manifestPluginLoaded = true;
}

doSomething();
