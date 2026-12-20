## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,14] :[14,15] {[16,17] name[18,19] ,[19,20] name[21,22] }[23,24] ,[24,25] name[26,27] :[27,28] [[29,30] name[30,31] ,[31,32] name[33,34] ][34,35] }[36,37] ,[37,38] ...[39,42] [[42,43] name[43,44] ,[44,45] name[46,47] ,[47,48] name[49,50] ][50,51] )[51,52] {[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="x"
    params[0]: ObjectPattern[11,37]
      properties[0]: Property[13,24] kind="init"
        key: Identifier[13,14] name="a"
        value: ObjectPattern[16,24]
          properties[0]: Property[18,19] shorthand kind="init"
            key: Identifier[18,19] name="w"
            value: Identifier[18,19] name="w"
          properties[1]: Property[21,22] shorthand kind="init"
            key: Identifier[21,22] name="x"
            value: Identifier[21,22] name="x"
      properties[1]: Property[26,35] kind="init"
        key: Identifier[26,27] name="b"
        value: ArrayPattern[29,35]
          elements[0]: Identifier[30,31] name="y"
          elements[1]: Identifier[33,34] name="z"
    params[1]: RestElement[39,51]
      argument: ArrayPattern[42,51]
        elements[0]: Identifier[43,44] name="a"
        elements[1]: Identifier[46,47] name="b"
        elements[2]: Identifier[49,50] name="c"
    body: BlockStatement[52,54]
```

## prints {"mode":"beautify"}: code

```
function x({ a: { w, x }, b: [y, z] }, ...[a, b, c]) {}
```

## prints {"mode":"minify"}: code

```
function x({a:{w,x},b:[y,z]},...[a,b,c]){}
```

## prints {"mode":"copy"}: code

```
function x({ a: { w, x }, b: [y, z] }, ...[a, b, c]){}
```
