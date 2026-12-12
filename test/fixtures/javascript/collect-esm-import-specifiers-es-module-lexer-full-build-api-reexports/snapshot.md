## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] name[14,15] }[16,17] name[18,22] string[23,31|24,30]="./m.js" ;[31,32] export[33,39] *[40,41] name[42,44] name[45,47] name[48,52] string[53,61|54,60]="./n.js" ;[61,62] export[63,69] *[70,71] name[72,76] string[77,87|78,86]="./all.js" ;[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: ExportNamedDeclaration[0,32]
    specifiers: ExportSpecifier[9,15]
      local: Identifier[9,10] name="x"
      exported: Identifier[14,15] name="y"
    source: Literal[23,31] value="./m.js" raw="'./m.js'"
  body[1]: ExportAllDeclaration[33,62]
    exported: Identifier[45,47] name="ns"
    source: Literal[53,61] value="./n.js" raw="'./n.js'"
  body[2]: ExportAllDeclaration[63,88]
    source: Literal[77,87] value="./all.js" raw="'./all.js'"
```

## prints {"mode":"beautify"}: code

```
export { x as y } from "./m.js";
export * as ns from "./n.js";
export * from "./all.js";
```

## prints {"mode":"minify"}: code

```
export{x as y}from"./m.js";export*as ns from"./n.js";export*from"./all.js";
```

## prints {"mode":"copy"}: code

```
export { x as y } from './m.js';
export * as ns from './n.js';
export * from './all.js';
```
