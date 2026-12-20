## tokenizes: tokens

```
this[0,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: ThisExpression[0,4]
```

## prints {"mode":"beautify"}: code

```
this;
```

## prints {"mode":"copy"}: code

```
this

```
