## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] {[5,6] name[7,8] :[8,9] {[10,11] name[12,13] ,[13,14] name[15,16] }[17,18] ,[18,19] name[20,21] :[21,22] [[23,24] name[24,25] ,[25,26] name[27,28] ][28,29] }[30,31] ,[31,32] ...[33,36] [[36,37] name[37,38] ,[38,39] name[40,41] ,[41,42] name[43,44] ][44,45] )[45,46] {[46,47] }[47,48] }[49,50] )[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: ObjectExpression[1,50]
      properties: Property[3,48] method kind="init"
        key: Identifier[3,4] name="x"
        value: FunctionExpression[4,48]
          params[0]: ObjectPattern[5,31]
            properties[0]: Property[7,18] kind="init"
              key: Identifier[7,8] name="a"
              value: ObjectPattern[10,18]
                properties[0]: Property[12,13] shorthand kind="init"
                  key: Identifier[12,13] name="w"
                  value: Identifier[12,13] name="w"
                properties[1]: Property[15,16] shorthand kind="init"
                  key: Identifier[15,16] name="x"
                  value: Identifier[15,16] name="x"
            properties[1]: Property[20,29] kind="init"
              key: Identifier[20,21] name="b"
              value: ArrayPattern[23,29]
                elements[0]: Identifier[24,25] name="y"
                elements[1]: Identifier[27,28] name="z"
          params[1]: RestElement[33,45]
            argument: ArrayPattern[36,45]
              elements[0]: Identifier[37,38] name="a"
              elements[1]: Identifier[40,41] name="b"
              elements[2]: Identifier[43,44] name="c"
          body: BlockStatement[46,48]
```

## prints {"mode":"beautify"}: code

```
({ x({ a: { w, x }, b: [y, z] }, ...[a, b, c]) {} });
```

## prints {"mode":"minify"}: code

```
({x({a:{w,x},b:[y,z]},...[a,b,c]){}});
```

## prints {"mode":"copy"}: code

```
({ x({ a: { w, x }, b: [y, z] }, ...[a, b, c]){} })
```
