## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,21|19,20]="x" ;[21,22] export[23,29] *[30,31] name[32,34] name[35,37] name[38,42] string[43,46|44,45]="y" ;[46,47] export[48,54] *[55,56] name[57,61] string[62,65|63,64]="z" ;[65,66] export[67,73] const[74,79] name[80,81] =[82,83] num[84,85] ;[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: ExportNamedDeclaration[0,22]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="x"
      exported: Identifier[9,10] name="x"
    source: Literal[18,21] value="x" raw="\"x\""
  body[1]: ExportAllDeclaration[23,47]
    exported: Identifier[35,37] name="ns"
    source: Literal[43,46] value="y" raw="\"y\""
  body[2]: ExportAllDeclaration[48,66]
    source: Literal[62,65] value="z" raw="\"z\""
  body[3]: ExportNamedDeclaration[67,86]
    declaration: VariableDeclaration[74,86] kind="const"
      declarations: VariableDeclarator[80,85]
        id: Identifier[80,81] name="w"
        init: Literal[84,85] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export { x } from "x";
export * as ns from "y";
export * from "z";
export const w = 1;
```

## prints {"mode":"minify"}: code

```
export{x}from"x";export*as ns from"y";export*from"z";export const w=1;
```

## prints {"mode":"copy"}: code

```
export { x } from "x";
export * as ns from "y";
export * from "z";
export const w = 1;

```
