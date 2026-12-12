## tokenizes: tokens

```
name[0,1] in[2,4] name[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: BinaryExpression[0,6] operator="in"
      left: Identifier[0,1] name="x"
      right: Identifier[5,6] name="y"
```

## prints {"mode":"beautify"}: code

```
x in y;
```

## prints {"mode":"copy"}: code

```
x in y

```
