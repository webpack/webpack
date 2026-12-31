// Development only: applies updates and follows changes that only the server bundles see.
import hotClient from "webpack-hot-middleware/client?reload=true&overlay=true";

hotClient.subscribe(({ action, reload }) => {
	if (action !== "server-update") return;
	if (reload) window.location.reload();
	else window.dispatchEvent(new Event("server-components-update"));
});
