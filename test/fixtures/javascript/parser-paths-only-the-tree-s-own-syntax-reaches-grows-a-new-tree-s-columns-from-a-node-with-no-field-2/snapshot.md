## tokenizes: tokens

```
this[0,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: ThisExpression[0,4]
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
this;
```
