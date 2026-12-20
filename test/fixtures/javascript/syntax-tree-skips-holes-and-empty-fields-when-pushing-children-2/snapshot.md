## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="./a" name[24,30] {[31,32] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] ;[47,48] export[49,55] {[56,57] name[58,59] }[60,61] name[62,66] string[67,72|68,71]="./b" name[73,79] {[80,81] name[82,86] :[86,87] string[88,94|89,93]="json" }[95,96] ;[96,97] import[98,104] name[105,106] name[107,111] string[112,117|113,116]="./c" ;[117,118] export[119,125] {[126,127] name[128,129] }[130,131] ;[131,132] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: ExportNamedDeclaration[0,48]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
    source: Literal[18,23] value="./a" raw="\"./a\""
    attributes: ImportAttribute[33,45]
      key: Identifier[33,37] name="type"
      value: Literal[39,45] value="json" raw="\"json\""
  body[1]: ExportNamedDeclaration[49,97]
    specifiers: ExportSpecifier[58,59]
      local: Identifier[58,59] name="b"
      exported: Identifier[58,59] name="b"
    source: Literal[67,72] value="./b" raw="\"./b\""
    attributes: ImportAttribute[82,94]
      key: Identifier[82,86] name="type"
      value: Literal[88,94] value="json" raw="\"json\""
  body[2]: ImportDeclaration[98,118]
    specifiers: ImportDefaultSpecifier[105,106]
      local: Identifier[105,106] name="c"
    source: Literal[112,117] value="./c" raw="\"./c\""
  body[3]: ExportNamedDeclaration[119,132]
    specifiers: ExportSpecifier[128,129]
      local: Identifier[128,129] name="c"
      exported: Identifier[128,129] name="c"
```

## prints {"mode":"beautify"}: code

```
export { a } from "./a"assert{ type: "json" };
export { b } from "./b"assert{ type: "json" };
import c from "./c";
export { c };
```

## prints {"mode":"minify"}: code

```
export{a}from"./a"assert{type:"json"};export{b}from"./b"assert{type:"json"};import c from"./c";export{c};
```

## prints {"mode":"copy"}: code

```
export { a } from "./a" assert { type: "json" };
export { b } from "./b" assert { type: "json" };
import c from "./c";
export { c };
```
