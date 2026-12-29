import image from "./image.png";

export const url = new URL(image, "https://example.com/").href;
export const resolved = url;
