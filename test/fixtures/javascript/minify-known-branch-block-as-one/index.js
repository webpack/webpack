function adjustCanvasSize(canvas, targetSize) {
	if (canvas.width !== targetSize.x) {
		if (true) {
			console.log("WARNING: canvas-size needs to be adjusted");
		}
		canvas.width = targetSize.x;
	}
}
function keepsElse(canvas, check) {
	if (canvas.width) {
		if (true) {
			if (check) canvas.height = 1;
		}
	} else {
		canvas.width = 2;
	}
}
module.exports = { adjustCanvasSize, keepsElse };
