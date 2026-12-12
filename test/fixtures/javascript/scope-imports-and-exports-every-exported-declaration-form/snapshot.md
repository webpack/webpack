## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] export[23,29] class[30,35] name[36,37] {[38,39] }[39,40] export[41,47] name[48,51] name[52,53] ;[53,54] export[55,61] var[62,65] name[66,68] ;[68,69] export[70,76] const[77,82] name[83,85] =[86,87] num[88,89] ;[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ExportNamedDeclaration[0,22]
    declaration: FunctionDeclaration[7,22]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,22]
  body[1]: ExportNamedDeclaration[23,40]
    declaration: ClassDeclaration[30,40]
      id: Identifier[36,37] name="C"
      body: ClassBody[38,40]
  body[2]: ExportNamedDeclaration[41,54]
    declaration: VariableDeclaration[48,54] kind="let"
      declarations: VariableDeclarator[52,53]
        id: Identifier[52,53] name="l"
  body[3]: ExportNamedDeclaration[55,69]
    declaration: VariableDeclaration[62,69] kind="var"
      declarations: VariableDeclarator[66,68]
        id: Identifier[66,68] name="v2"
  body[4]: ExportNamedDeclaration[70,90]
    declaration: VariableDeclaration[77,90] kind="const"
      declarations: VariableDeclarator[83,89]
        id: Identifier[83,85] name="c2"
        init: Literal[88,89] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export function f() {}
export class C {}
export let l;
export var v2;
export const c2 = 1;
```

## prints {"mode":"minify"}: code

```
export function f(){}export class C{}export let l;export var v2;export const c2=1;
```

## prints {"mode":"copy"}: code

```
export function f() {} export class C {} export let l; export var v2; export const c2 = 1;
```
