## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] ([7,8] ([8,9] name[9,10] ,[10,11] name[12,13] )[13,14] =>[15,17] ([18,19] name[19,20] ,[20,21] name[22,23] ,[23,24] name[25,26] )[26,27] )[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: ArrowFunctionExpression[0,28] expression
      params: Identifier[1,2] name="x"
      body: ArrowFunctionExpression[8,27] expression
        params[0]: Identifier[9,10] name="y"
        params[1]: Identifier[12,13] name="z"
        body: SequenceExpression[19,26]
          expressions[0]: Identifier[19,20] name="x"
          expressions[1]: Identifier[22,23] name="y"
          expressions[2]: Identifier[25,26] name="z"
```

## prints {"mode":"beautify"}: code

```
(x) => (y, z) => (x, y, z);
```

## prints {"mode":"minify"}: code

```
x=>(y,z)=>(x,y,z);
```

## prints {"mode":"copy"}: code

```
(x) => ((y, z) => (x, y, z))

```
