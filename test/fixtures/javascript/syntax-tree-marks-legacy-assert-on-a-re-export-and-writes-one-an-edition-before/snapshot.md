## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" name[24,30] {[31,32] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] ;[47,48] export[49,55] {[56,57] name[58,59] }[60,61] name[62,66] string[67,72|68,71]="./b" with[73,77] {[78,79] name[80,84] :[84,85] string[86,92|87,91]="json" }[93,94] ;[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: ExportNamedDeclaration[0,48]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
    attributes: ImportAttribute[33,45]
      key: Identifier[33,37] name="type"
      value: Literal[39,45] value="json" raw="\"json\""
  body[1]: ExportNamedDeclaration[49,95]
    specifiers: ExportSpecifier[58,59]
      local: Identifier[58,59] name="b"
      exported: Identifier[58,59] name="b"
    source: Literal[67,72] value="./b" raw="\"./b\""
    attributes: ImportAttribute[80,92]
      key: Identifier[80,84] name="type"
      value: Literal[86,92] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { a } from "./a"assert{ type: "json" };
export { b } from "./b"with{ type: "json" };
```

## prints {"mode":"minify"}: code

```
export{a}from"./a"assert{type:"json"};export{b}from"./b"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { a } from "./a" assert { type: "json" };
export { b } from "./b" with { type: "json" };
```
