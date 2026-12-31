import "expo-router/entry-classic";

// Never called. It gives every "use client" file a chunk for server components to refer to.
export const loadClientReference = (request) =>
	import(/* webpackChunkName: "client-[request]" */ `../client/${request}`);
