## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] {[12,13] name[14,15] :[15,16] {[17,18] name[19,20] ,[20,21] name[22,23] }[24,25] ,[25,26] name[27,28] :[28,29] [[30,31] name[31,32] ,[32,33] name[34,35] ][35,36] }[37,38] ,[38,39] ...[40,43] [[43,44] name[44,45] ,[45,46] name[47,48] ,[48,49] name[50,51] ][51,52] )[52,53] {[53,54] }[54,55] )[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: FunctionExpression[1,55]
      id: Identifier[10,11] name="x"
      params[0]: ObjectPattern[12,38]
        properties[0]: Property[14,25] kind="init"
          key: Identifier[14,15] name="a"
          value: ObjectPattern[17,25]
            properties[0]: Property[19,20] shorthand kind="init"
              key: Identifier[19,20] name="w"
              value: Identifier[19,20] name="w"
            properties[1]: Property[22,23] shorthand kind="init"
              key: Identifier[22,23] name="x"
              value: Identifier[22,23] name="x"
        properties[1]: Property[27,36] kind="init"
          key: Identifier[27,28] name="b"
          value: ArrayPattern[30,36]
            elements[0]: Identifier[31,32] name="y"
            elements[1]: Identifier[34,35] name="z"
      params[1]: RestElement[40,52]
        argument: ArrayPattern[43,52]
          elements[0]: Identifier[44,45] name="a"
          elements[1]: Identifier[47,48] name="b"
          elements[2]: Identifier[50,51] name="c"
      body: BlockStatement[53,55]
```

## prints {"mode":"beautify"}: code

```
(function x({ a: { w, x }, b: [y, z] }, ...[a, b, c]) {});
```

## prints {"mode":"minify"}: code

```
(function x({a:{w,x},b:[y,z]},...[a,b,c]){});
```

## prints {"mode":"copy"}: code

```
(function x({ a: { w, x }, b: [y, z] }, ...[a, b, c]){})
```
