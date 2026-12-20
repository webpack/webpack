## tokenizes: tokens

```
name[0,1] instanceof[2,12] name[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: BinaryExpression[0,14] operator="instanceof"
      left: Identifier[0,1] name="x"
      right: Identifier[13,14] name="y"
```

## prints {"mode":"beautify"}: code

```
x instanceof y;
```

## prints {"mode":"copy"}: code

```
x instanceof y

```
