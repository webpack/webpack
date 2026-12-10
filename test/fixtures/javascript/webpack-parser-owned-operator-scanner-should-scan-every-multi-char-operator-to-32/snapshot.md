## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: BinaryExpression[0,5] operator=">"
      left: Identifier[0,1] name="a"
      right: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
a > b;
```

## prints {"mode":"minify"}: code

```
a>b;
```
