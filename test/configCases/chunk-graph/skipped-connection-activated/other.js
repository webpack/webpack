export const load = () => import("./api").then((api) => api.name);
