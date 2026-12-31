## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" name[24,30] {[31,32] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExportNamedDeclaration[0,48]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
    attributes: ImportAttribute[33,45]
      key: Identifier[33,37] name="type"
      value: Literal[39,45] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
export { a } from "./a" assert { type: "json" };
```

## prints {"mode":"minify"}: code

```
export{a}from"./a"assert{type:"json"};
```

## prints {"mode":"copy"}: code

```
export { a } from "./a" assert { type: "json" };

```
