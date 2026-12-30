## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,24|15,23]="./j.json" with[25,29] {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] ;[46,47] export[48,54] {[55,56] name[57,58] }[59,60] name[61,65] string[66,71|67,70]="./k" with[72,76] {[77,78] name[79,83] :[83,84] string[85,88|86,87]="x" }[89,90] ;[90,91] end=91
```

## parses: tree

```
Program[0,91] sourceType="module"
  body[0]: ImportDeclaration[0,47]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="j"
    source: Literal[14,24] value="./j.json" raw="\"./j.json\""
    attributes: ImportAttribute[32,44]
      key: Identifier[32,36] name="type"
      value: Literal[38,44] value="json" raw="\"json\""
  body[1]: ExportNamedDeclaration[48,91]
    specifiers: ExportSpecifier[57,58]
      local: Identifier[57,58] name="k"
      exported: Identifier[57,58] name="k"
    source: Literal[66,71] value="./k" raw="\"./k\""
    attributes: ImportAttribute[79,88]
      key: Identifier[79,83] name="type"
      value: Literal[85,88] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
import j from "./j.json" with { type: "json" };
export { k } from "./k" with { type: "x" };
```

## prints {"mode":"minify"}: code

```
import j from"./j.json"with{type:"json"};export{k}from"./k"with{type:"x"};
```

## prints {"mode":"copy"}: code

```
import j from "./j.json" with { type: "json" }; export { k } from "./k" with { type: "x" };
```
