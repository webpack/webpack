## tokenizes: tokens

```
var[0,3] name[4,8] ;[8,9] export[10,16] {[17,18] name[19,23] name[24,26] string[27,30|28,29]="a" }[31,32] ;[32,33] export[34,40] {[41,42] name[43,47] name[48,50] string[51,56|52,55]="b c" }[57,58] name[59,63] string[64,67|65,66]="m" ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="type"
  body[1]: ExportNamedDeclaration[10,33]
    specifiers: ExportSpecifier[19,30]
      local: Identifier[19,23] name="type"
      exported: Literal[27,30] value="a" raw="\"a\""
  body[2]: ExportNamedDeclaration[34,68]
    specifiers: ExportSpecifier[43,56]
      local: Identifier[43,47] name="type"
      exported: Literal[51,56] value="b c" raw="\"b c\""
    source: Literal[64,67] value="m" raw="\"m\""
```

## prints {"mode":"beautify"}: code

```
var type;
export { type as "a" };
export { type as "b c" } from "m";
```

## prints {"mode":"minify"}: code

```
var type;export{type as"a"};export{type as"b c"}from"m";
```

## prints {"mode":"copy"}: code

```
var type;
export { type as "a" };
export { type as "b c" } from "m";

```
