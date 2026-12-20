## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] /[4,5] num[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="/"
      left: CallExpression[0,3]
        callee: Identifier[0,1] name="f"
      right: Literal[6,7] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
f() / 2;
```

## prints {"mode":"minify"}: code

```
f()/2;
```

## prints {"mode":"copy"}: code

```
f() / 2
```
