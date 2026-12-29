import * as umd from "./umd";

export const direct = () => umd.parse();
export const label = Reflect.get({ value: "label" }, "value");
