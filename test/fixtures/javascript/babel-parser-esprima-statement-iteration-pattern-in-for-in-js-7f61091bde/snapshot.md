## tokenizes: tokens

```
for[0,3] ([3,4] [[4,5] name[5,6] ,[6,7] name[7,8] [[8,9] name[9,10] ][10,11] ,[11,12] {[12,13] name[13,14] ,[14,15] name[15,16] =[16,17] name[17,18] ,[18,19] [[19,20] name[20,21] ][21,22] :[22,23] [[23,24] name[24,25] ,[25,26] name[26,27] ([27,28] )[28,29] .[29,30] name[30,31] ,[31,32] ([32,33] num[33,34] )[34,35] .[35,36] name[36,37] ,[37,38] ...[38,41] name[41,42] [[42,43] num[43,44] ][44,45] ][45,46] }[46,47] ][47,48] in[49,51] num[52,53] )[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ForInStatement[0,55]
    left: ArrayPattern[4,48]
      elements[0]: Identifier[5,6] name="a"
      elements[1]: MemberExpression[7,11] computed
        object: Identifier[7,8] name="b"
        property: Identifier[9,10] name="a"
      elements[2]: ObjectPattern[12,47]
        properties[0]: Property[13,14] shorthand kind="init"
          key: Identifier[13,14] name="c"
          value: Identifier[13,14] name="c"
        properties[1]: Property[15,18] shorthand kind="init"
          key: Identifier[15,16] name="d"
          value: AssignmentPattern[15,18]
            left: Identifier[15,16] name="d"
            right: Identifier[17,18] name="e"
        properties[2]: Property[19,46] computed kind="init"
          key: Identifier[20,21] name="f"
          value: ArrayPattern[23,46]
            elements[0]: Identifier[24,25] name="g"
            elements[1]: MemberExpression[26,31]
              object: CallExpression[26,29]
                callee: Identifier[26,27] name="h"
              property: Identifier[30,31] name="a"
            elements[2]: MemberExpression[32,37]
              object: Literal[33,34] value=0 raw="0"
              property: Identifier[36,37] name="k"
            elements[3]: RestElement[38,45]
              argument: MemberExpression[41,45] computed
                object: Identifier[41,42] name="i"
                property: Literal[43,44] value=0 raw="0"
    right: Literal[52,53] value=0 raw="0"
    body: EmptyStatement[54,55]
```

## prints {"mode":"beautify"}: code

```
for ([a, b[a], { c, d = e, [f]: [g, h().a, (0).k, ...i[0]] }] in 0) ;
```

## prints {"mode":"minify"}: code

```
for([a,b[a],{c,d=e,[f]:[g,h().a,(0).k,...i[0]]}]in 0);
```

## prints {"mode":"copy"}: code

```
for([a,b[a],{c,d=e,[f]:[g,h().a,(0).k,...i[0]]}] in 0);

```
