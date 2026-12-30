## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,24|15,23]="./a.json" name[25,31] {[32,33] name[34,38] :[38,39] string[40,46|41,45]="json" }[47,48] ;[48,49] export[50,56] {[57,58] name[59,60] }[61,62] name[63,67] string[68,78|69,77]="./b.json" name[79,85] {[86,87] name[88,92] :[92,93] string[94,100|95,99]="json" }[101,102] ;[102,103] name[104,105] ;[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: ImportDeclaration[0,49]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="j"
    source: Literal[14,24] value="./a.json" raw="\"./a.json\""
    attributes: ImportAttribute[34,46]
      key: Identifier[34,38] name="type"
      value: Literal[40,46] value="json" raw="\"json\""
  body[1]: ExportNamedDeclaration[50,103]
    specifiers: ExportSpecifier[59,60]
      local: Identifier[59,60] name="k"
      exported: Identifier[59,60] name="k"
    source: Literal[68,78] value="./b.json" raw="\"./b.json\""
    attributes: ImportAttribute[88,100]
      key: Identifier[88,92] name="type"
      value: Literal[94,100] value="json" raw="\"json\""
  body[2]: ExpressionStatement[104,106]
    expression: Identifier[104,105] name="j"
```

## prints {"mode":"beautify"}: code

```
import j from "./a.json" assert { type: "json" };
export { k } from "./b.json" assert { type: "json" };
j;
```

## prints {"mode":"minify"}: code

```
import j from"./a.json"assert{type:"json"};export{k}from"./b.json"assert{type:"json"};j;
```

## prints {"mode":"copy"}: code

```
import j from "./a.json" assert { type: "json" }; export { k } from "./b.json" assert { type: "json" }; j;
```
