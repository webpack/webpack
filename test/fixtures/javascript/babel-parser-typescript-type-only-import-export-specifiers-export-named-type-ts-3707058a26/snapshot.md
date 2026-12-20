## tokenizes: tokens

```
export[0,6] {[7,8] name[9,13] }[14,15] name[16,20] string[21,31|22,30]="./mod.js" ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExportNamedDeclaration[0,32]
    specifiers: ExportSpecifier[9,13]
      local: Identifier[9,13] name="type"
      exported: Identifier[9,13] name="type"
    source: Literal[21,31] value="./mod.js" raw="\"./mod.js\""
```

## prints {"mode":"beautify"}: code

```
export { type } from "./mod.js";
```

## prints {"mode":"minify"}: code

```
export{type}from"./mod.js";
```

## prints {"mode":"copy"}: code

```
export { type } from "./mod.js";

```
