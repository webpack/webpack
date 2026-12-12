## tokenizes: tokens

```
var[0,3] [[4,5] name[5,6] ,[6,7] ,[8,9] name[10,11] =[12,13] num[14,15] ,[15,16] ...[17,20] name[20,21] ][21,22] =[23,24] name[25,26] ;[26,27] var[28,31] {[32,33] name[34,35] ,[35,36] name[37,38] :[38,39] name[40,41] ,[41,42] name[43,44] =[45,46] num[47,48] ,[48,49] ...[50,53] name[53,54] }[55,56] =[57,58] name[59,60] ;[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="var"
    declarations: VariableDeclarator[4,26]
      id: ArrayPattern[4,22]
        elements[0]: Identifier[5,6] name="a"
        elements[1]: null
        elements[2]: AssignmentPattern[10,15]
          left: Identifier[10,11] name="b"
          right: Literal[14,15] value=1 raw="1"
        elements[3]: RestElement[17,21]
          argument: Identifier[20,21] name="c"
      init: Identifier[25,26] name="d"
  body[1]: VariableDeclaration[28,61] kind="var"
    declarations: VariableDeclarator[32,60]
      id: ObjectPattern[32,56]
        properties[0]: Property[34,35] shorthand kind="init"
          key: Identifier[34,35] name="e"
          value: Identifier[34,35] name="e"
        properties[1]: Property[37,41] kind="init"
          key: Identifier[37,38] name="f"
          value: Identifier[40,41] name="g"
        properties[2]: Property[43,48] shorthand kind="init"
          key: Identifier[43,44] name="h"
          value: AssignmentPattern[43,48]
            left: Identifier[43,44] name="h"
            right: Literal[47,48] value=2 raw="2"
        properties[3]: RestElement[50,54]
          argument: Identifier[53,54] name="i"
      init: Identifier[59,60] name="j"
```

## prints {"mode":"beautify"}: code

```
var [a, , b = 1, ...c] = d;
var { e, f: g, h = 2, ...i } = j;
```

## prints {"mode":"minify"}: code

```
var[a,,b=1,...c]=d;var{e,f:g,h=2,...i}=j;
```

## prints {"mode":"copy"}: code

```
var [a, , b = 1, ...c] = d; var { e, f: g, h = 2, ...i } = j;
```
