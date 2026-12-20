const worker = new Worker(new URL("./worker.js", import.meta.url));
worker.onmessage = (event) => {
	document.getElementById("app").textContent = event.data;
};
