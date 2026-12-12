## tokenizes: tokens

```
export[0,6] const[7,12] name[13,15] =[16,17] num[18,19] ;[19,20] export[21,27] function[28,36] name[37,39] ([39,40] )[40,41] {[42,43] }[43,44] export[45,51] default[52,59] class[60,65] {[66,67] }[67,68] var[69,72] name[73,75] ;[75,76] export[77,83] {[84,85] name[86,88] name[89,91] string[92,95|93,94]="b" }[96,97] ;[97,98] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExportNamedDeclaration[0,20]
    declaration: VariableDeclaration[7,20] kind="const"
      declarations: VariableDeclarator[13,19]
        id: Identifier[13,15] name="e1"
        init: Literal[18,19] value=1 raw="1"
  body[1]: ExportNamedDeclaration[21,44]
    declaration: FunctionDeclaration[28,44]
      id: Identifier[37,39] name="e2"
      body: BlockStatement[42,44]
  body[2]: ExportDefaultDeclaration[45,68]
    declaration: ClassDeclaration[60,68]
      body: ClassBody[66,68]
  body[3]: VariableDeclaration[69,76] kind="var"
    declarations: VariableDeclarator[73,75]
      id: Identifier[73,75] name="ea"
  body[4]: ExportNamedDeclaration[77,98]
    specifiers: ExportSpecifier[86,95]
      local: Identifier[86,88] name="ea"
      exported: Literal[92,95] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
export const e1 = 1;
export function e2() {}
export default class {}
var ea;
export { ea as "b" };
```

## prints {"mode":"minify"}: code

```
export const e1=1;export function e2(){}export default class{}var ea;export{ea as"b"};
```

## prints {"mode":"copy"}: code

```
export const e1 = 1; export function e2() {} export default class {} var ea; export { ea as "b" };
```
