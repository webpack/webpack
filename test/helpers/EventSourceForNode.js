/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @import { IncomingMessage, ClientRequest } from "http" */

module.exports = class EventSource {
	/**
	 * @param {string} url url
	 */
	constructor(url) {
		/** @type {IncomingMessage | undefined} */
		this.response = undefined;
		/** @type {undefined | ((err: Error | { message: Error }) => void)} */
		this.onerror = undefined;
		/** @type {boolean} */
		this.closed = false;
		const request = (
			url.startsWith("https:") ? require("https") : require("http")
		).request(
			url,
			{
				agent: false,
				rejectUnauthorized: false,
				headers: { accept: "text/event-stream" }
			},
			(res) => {
				this.response = res;
				res.on("error", (err) => {
					if (!this.closed && this.onerror) this.onerror(err);
				});
			}
		);
		request.on("error", (err) => {
			if (!this.closed && this.onerror) this.onerror({ message: err });
		});
		request.end();
		/** @type {ClientRequest} */
		this.request = request;
	}

	close() {
		// Mark intentional so destroying the in-flight request/response below
		// doesn't surface its abort as an onerror. Destroying the request also
		// frees a pending socket when close() runs before the response arrives.
		this.closed = true;
		this.request.destroy();
		if (this.response) this.response.destroy();
	}

	// eslint-disable-next-line accessor-pairs
	set onopen(/** @type {(() => void) | null} */ value) {
		throw new Error("not implemented");
	}

	// eslint-disable-next-line accessor-pairs
	set onmessage(
		/** @type {((event: { data: string }) => void) | null} */ value
	) {
		throw new Error("not implemented");
	}
};
