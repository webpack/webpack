## tokenizes: tokens

```
name[0,1] instanceof[2,12] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: BinaryExpression[0,14] operator="instanceof"
      left: Identifier[0,1] name="a"
      right: Identifier[13,14] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a instanceof b;
```
