// Gives every "use client" file a chunk for server components to refer to.
import "./client-files";
import { readPayloads } from "../components/payloads";

if (process.env.NODE_ENV === "development") require("./hot");

readPayloads().then(() => require("expo-router/entry-classic"));
