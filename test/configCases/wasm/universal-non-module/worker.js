const options = { type: "module" };

new Worker(new URL("./index.js", import.meta.url), { ...options });
