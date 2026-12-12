## tokenizes: tokens

```
name[0,1] ,[1,2] name[3,4] ,[4,5] name[6,7] ;[7,8] name[9,10] ([10,11] ...[11,14] name[14,18] )[18,19] ;[19,20] [[21,22] ...[22,25] name[25,27] ][27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: SequenceExpression[0,7]
      expressions[0]: Identifier[0,1] name="a"
      expressions[1]: Identifier[3,4] name="b"
      expressions[2]: Identifier[6,7] name="c"
  body[1]: ExpressionStatement[9,20]
    expression: CallExpression[9,19]
      callee: Identifier[9,10] name="f"
      arguments: SpreadElement[11,18]
        argument: Identifier[14,18] name="args"
  body[2]: ExpressionStatement[21,29]
    expression: ArrayExpression[21,28]
      elements: SpreadElement[22,27]
        argument: Identifier[25,27] name="xs"
```

## prints {"mode":"beautify"}: code

```
a, b, c;
f(...args);
[...xs];
```

## prints {"mode":"minify"}: code

```
a,b,c;f(...args);[...xs];
```

## prints {"mode":"copy"}: code

```
a, b, c; f(...args); [...xs];
```
