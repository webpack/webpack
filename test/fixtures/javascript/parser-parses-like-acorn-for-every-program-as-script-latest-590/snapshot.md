## tokenizes: tokens

```
export[0,6] const[7,12] [[13,14] name[14,15] ,[15,16] {[17,18] name[19,20] }[21,22] ,[22,23] ...[24,27] name[27,28] ][28,29] =[30,31] name[32,33] ;[33,34] export[35,41] name[42,45] {[46,47] name[48,49] =[50,51] num[52,53] ,[53,54] ...[55,58] name[58,59] }[60,61] =[62,63] name[64,65] ;[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExportNamedDeclaration[0,34]
    declaration: VariableDeclaration[7,34] kind="const"
      declarations: VariableDeclarator[13,33]
        id: ArrayPattern[13,29]
          elements[0]: Identifier[14,15] name="a"
          elements[1]: ObjectPattern[17,22]
            properties: Property[19,20] shorthand kind="init"
              key: Identifier[19,20] name="b"
              value: Identifier[19,20] name="b"
          elements[2]: RestElement[24,28]
            argument: Identifier[27,28] name="c"
        init: Identifier[32,33] name="d"
  body[1]: ExportNamedDeclaration[35,66]
    declaration: VariableDeclaration[42,66] kind="let"
      declarations: VariableDeclarator[46,65]
        id: ObjectPattern[46,61]
          properties[0]: Property[48,53] shorthand kind="init"
            key: Identifier[48,49] name="e"
            value: AssignmentPattern[48,53]
              left: Identifier[48,49] name="e"
              right: Literal[52,53] value=1 raw="1"
          properties[1]: RestElement[55,59]
            argument: Identifier[58,59] name="f"
        init: Identifier[64,65] name="g"
```

## prints {"mode":"beautify"}: code

```
export const [a, { b }, ...c] = d;
export let { e = 1, ...f } = g;
```

## prints {"mode":"minify"}: code

```
export const[a,{b},...c]=d;export let{e=1,...f}=g;
```

## prints {"mode":"copy"}: code

```
export const [a, { b }, ...c] = d; export let { e = 1, ...f } = g;
```
