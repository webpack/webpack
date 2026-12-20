## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[2,4] name[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="=="
      left: Identifier[0,1] name="a"
      right: Identifier[5,6] name="b"
```

## prints {"mode":"beautify"}: code

```
a == b;
```

## prints {"mode":"minify"}: code

```
a==b;
```
