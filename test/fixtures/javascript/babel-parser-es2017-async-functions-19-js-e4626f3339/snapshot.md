## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] name[5,10] ([10,11] num[11,12] ,[12,13] num[14,15] )[15,16] ,[16,17] name[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: CallExpression[0,20]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: CallExpression[5,16]
        callee: Identifier[5,10] name="async"
        arguments[0]: Literal[11,12] value=1 raw="1"
        arguments[1]: Literal[14,15] value=2 raw="2"
      arguments[2]: Identifier[18,19] name="b"
```

## prints {"mode":"beautify"}: code

```
f(a, async(1, 2), b);
```

## prints {"mode":"minify"}: code

```
f(a,async(1,2),b);
```

## prints {"mode":"copy"}: code

```
f(a, async(1, 2), b)
```
