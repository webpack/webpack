## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] num[17,18] ;[18,19] export[20,26] function[27,35] name[36,37] ([37,38] )[38,39] {[40,41] }[41,42] export[43,49] class[50,55] name[56,57] {[58,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="const"
      declarations: VariableDeclarator[13,18]
        id: Identifier[13,14] name="e"
        init: Literal[17,18] value=1 raw="1"
  body[1]: ExportNamedDeclaration[20,42]
    declaration: FunctionDeclaration[27,42]
      id: Identifier[36,37] name="g"
      body: BlockStatement[40,42]
  body[2]: ExportNamedDeclaration[43,60]
    declaration: ClassDeclaration[50,60]
      id: Identifier[56,57] name="H"
      body: ClassBody[58,60]
```

## prints {"mode":"beautify"}: code

```
export const e = 1;
export function g() {}
export class H {}
```

## prints {"mode":"minify"}: code

```
export const e=1;export function g(){}export class H{}
```

## prints {"mode":"copy"}: code

```
export const e = 1; export function g() {} export class H {}
```
