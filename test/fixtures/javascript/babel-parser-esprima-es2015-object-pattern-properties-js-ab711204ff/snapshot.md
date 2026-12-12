## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] ,[6,7] name[7,8] =[8,9] num[9,10] ,[10,11] name[11,12] :[12,13] name[13,14] ,[14,15] name[15,16] :[16,17] name[17,18] =[18,19] num[19,20] ,[20,21] [[21,22] name[22,23] ][23,24] :[24,25] [[25,26] name[26,27] ][27,28] }[28,29] =[29,30] num[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: VariableDeclaration[0,31] kind="let"
    declarations: VariableDeclarator[4,31]
      id: ObjectPattern[4,29]
        properties[0]: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[5,6] name="a"
        properties[1]: Property[7,10] shorthand kind="init"
          key: Identifier[7,8] name="b"
          value: AssignmentPattern[7,10]
            left: Identifier[7,8] name="b"
            right: Literal[9,10] value=0 raw="0"
        properties[2]: Property[11,14] kind="init"
          key: Identifier[11,12] name="c"
          value: Identifier[13,14] name="d"
        properties[3]: Property[15,20] kind="init"
          key: Identifier[15,16] name="e"
          value: AssignmentPattern[17,20]
            left: Identifier[17,18] name="f"
            right: Literal[19,20] value=0 raw="0"
        properties[4]: Property[21,28] computed kind="init"
          key: Identifier[22,23] name="g"
          value: ArrayPattern[25,28]
            elements: Identifier[26,27] name="h"
      init: Literal[30,31] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let { a, b = 0, c: d, e: f = 0, [g]: [h] } = 0;
```

## prints {"mode":"minify"}: code

```
let{a,b=0,c:d,e:f=0,[g]:[h]}=0;
```

## prints {"mode":"copy"}: code

```
let {a,b=0,c:d,e:f=0,[g]:[h]}=0

```
