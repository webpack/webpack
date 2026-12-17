## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] =>[6,8] ([9,10] {[10,11] name[12,13] }[14,15] )[15,16] :[17,18] name[19,20] =>[21,23] ([24,25] {[25,26] name[27,28] }[29,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ConditionalExpression[0,31]
      test: Identifier[0,1] name="x"
      consequent: ArrowFunctionExpression[4,16] expression
        params: Identifier[4,5] name="y"
        body: ObjectExpression[10,15]
          properties: Property[12,13] shorthand kind="init"
            key: Identifier[12,13] name="y"
            value: Identifier[12,13] name="y"
      alternate: ArrowFunctionExpression[19,31] expression
        params: Identifier[19,20] name="z"
        body: ObjectExpression[25,30]
          properties: Property[27,28] shorthand kind="init"
            key: Identifier[27,28] name="z"
            value: Identifier[27,28] name="z"
```

## prints {"mode":"beautify"}: code

```
x ? (y) => ({ y: y }) : (z) => ({ z: z });
```

## prints {"mode":"minify"}: code

```
x?y=>({y:y}):z=>({z:z});
```

## prints {"mode":"copy"}: code

```
x ? y => ({ y }) : z => ({ z });

```
