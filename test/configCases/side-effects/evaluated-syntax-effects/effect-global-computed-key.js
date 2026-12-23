import { call } from "./state";

const { [call("global computed key")]: value } = Math;
