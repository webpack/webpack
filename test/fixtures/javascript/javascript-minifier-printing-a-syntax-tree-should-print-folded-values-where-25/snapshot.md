## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] *[4,5] ([6,7] num[7,8] ?[9,10] name[11,12] :[13,14] name[15,16] )[16,17] ,[17,18] ([19,20] num[20,21] ?[22,23] name[24,25] :[26,27] name[28,29] )[29,30] .[30,31] name[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,33]
      callee: Identifier[0,1] name="g"
      arguments[0]: BinaryExpression[2,17] operator="*"
        left: Identifier[2,3] name="a"
        right: ConditionalExpression[7,16]
          test: Literal[7,8] value=1 raw="1"
          consequent: Identifier[11,12] name="b"
          alternate: Identifier[15,16] name="c"
      arguments[1]: MemberExpression[19,32]
        object: ConditionalExpression[20,29]
          test: Literal[20,21] value=1 raw="1"
          consequent: Identifier[24,25] name="x"
          alternate: Identifier[28,29] name="y"
        property: Identifier[31,32] name="z"
```

## prints {"mode":"beautify"}: code

```
g(a * (1 ? b : c), (1 ? x : y).z);
```

## prints {"mode":"minify"}: code

```
g(a*(1?b:c),(1?x:y).z);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
g(a*b,x.z);
```

## prints {"mode":"copy"}: code

```
g(a * (1 ? b : c), (1 ? x : y).z)
```
