type A = import("a");
type A = import("a").b;
type A = import("a").b.c;
type A = import("a").b<c>;
type A = import("a")<c>;
type A = import("a").b.c<d, e>[];
type A = import("a").default;
type A = import("a", { with: { "resolution-mode": "import" } });
type A = import("a", { with: { "resolution-mode": "import" } }).b<c>;
type A = import("a")["b"];
type A = import("a").b | import("c").d;
type A = keyof import("a");
type A = Array<import("a").b>;
let a: import("b").c = import("b");
import type A from "a";
import type { A } from "a";
import type { A, B as C } from "a";
import type * as A from "a";
import type {} from "a";
import { type A } from "a";
import { type A, B, type C as D } from "a";
import { type as } from "a";
import { type as as } from "a";
import { type as as as } from "a";
import { type type } from "a";
import { type type as type } from "a";
import { type as b } from "a";
import { type "a-b" as c } from "a";
import { "a-b" as c } from "a";
import { type default as A } from "a";
import type from "a";
import type type from "a";
import type from from "a";
import type A from "a" with { type: "json" };
import type { A } from "a" with { type: "json" };
import type a = require("a");
import type type = require("a");
export type { A };
export type { A, B as C };
export type { A } from "a";
export type { default } from "a";
export type { A } from "a" with { type: "json" };
export type * from "a";
export type * as A from "a";
export { type A };
export { type as };
export { type A } from "a";
export { type default } from "a";
export type A = b;
export type A<T> = b;
export interface A {}
export declare const a: b;
export declare function a(): b;
export declare class A {}
export declare enum A {}
export declare const enum A {}
export declare namespace A {}
export declare type A = b;
export declare interface A {}
export declare abstract class A {}
export abstract class A {}
export namespace A {}
export default interface A {}
export default abstract class {}
export default function f<T>(a: T): T;
export { type a as type };
export {};
import {} from "a";
import from, { oneName } from "a";
import async, * as oneNamespace from "a";
import two, { type B } from "a";
import three, * as threeNamespace from "a";
const exported = 1;
export { exported as type };
