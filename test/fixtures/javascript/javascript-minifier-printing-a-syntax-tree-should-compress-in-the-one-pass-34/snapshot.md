## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] name[13,16] name[17,19] =[20,21] num[22,23] ;[23,24] export[25,31] function[32,40] name[41,42] ([42,43] )[43,44] {[45,46] }[46,47] function[48,56] name[57,66] ([66,67] )[67,68] {[69,70] }[70,71] var[72,75] name[76,78] =[79,80] num[81,82] ;[82,83] export[84,90] {[91,92] name[93,95] }[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="top"
      init: Literal[10,11] value=1 raw="1"
  body[1]: VariableDeclaration[13,24] kind="let"
    declarations: VariableDeclarator[17,23]
      id: Identifier[17,19] name="t2"
      init: Literal[22,23] value=2 raw="2"
  body[2]: ExportNamedDeclaration[25,47]
    declaration: FunctionDeclaration[32,47]
      id: Identifier[41,42] name="e"
      body: BlockStatement[45,47]
  body[3]: FunctionDeclaration[48,71]
    id: Identifier[57,66] name="unusedTop"
    body: BlockStatement[69,71]
  body[4]: VariableDeclaration[72,83] kind="var"
    declarations: VariableDeclarator[76,82]
      id: Identifier[76,78] name="ex"
      init: Literal[81,82] value=1 raw="1"
  body[5]: ExportNamedDeclaration[84,97]
    specifiers: ExportSpecifier[93,95]
      local: Identifier[93,95] name="ex"
      exported: Identifier[93,95] name="ex"
```

## prints {"mode":"beautify"}: code

```
var top = 1;
let t2 = 2;
export function e() {}
function unusedTop() {}
var ex = 1;
export { ex };
```

## prints {"mode":"minify"}: code

```
var top=1;let t2=2;export function e(){}function unusedTop(){}var ex=1;export{ex};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export function e(){}var ex=1;export{ex};
```

## prints {"mode":"copy"}: code

```
var top = 1; let t2 = 2; export function e() {} function unusedTop() {} var ex = 1; export { ex }
```
