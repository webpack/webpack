## tokenizes: tokens

```
name[0,1] /[1,2] name[2,3] /[3,4] name[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: BinaryExpression[0,5] operator="/"
      left: BinaryExpression[0,3] operator="/"
        left: Identifier[0,1] name="a"
        right: Identifier[2,3] name="b"
      right: Identifier[4,5] name="g"
```

## prints {"mode":"beautify"}: code

```
a / b / g;
```

## prints {"mode":"minify"}: code

```
a/b/g;
```

## prints {"mode":"copy"}: code

```
a/b/g
```
