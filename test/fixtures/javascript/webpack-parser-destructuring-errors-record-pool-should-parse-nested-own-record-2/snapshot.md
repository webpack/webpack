## tokenizes: tokens

```
name[0,1] ([1,2] name[2,7] ([8,9] name[9,10] =[11,12] num[13,14] )[14,15] =>[16,18] name[19,20] ,[20,21] ([22,23] name[23,24] =[25,26] num[27,28] )[28,29] =>[30,32] name[33,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: CallExpression[0,35]
      callee: Identifier[0,1] name="f"
      arguments[0]: ArrowFunctionExpression[2,20] expression async
        params: AssignmentPattern[9,14]
          left: Identifier[9,10] name="a"
          right: Literal[13,14] value=1 raw="1"
        body: Identifier[19,20] name="a"
      arguments[1]: ArrowFunctionExpression[22,34] expression
        params: AssignmentPattern[23,28]
          left: Identifier[23,24] name="b"
          right: Literal[27,28] value=2 raw="2"
        body: Identifier[33,34] name="b"
```

## prints {"mode":"beautify"}: code

```
f(async (a = 1) => a, (b = 2) => b);
```

## prints {"mode":"minify"}: code

```
f(async(a=1)=>a,(b=2)=>b);
```
