## tokenizes: tokens

```
num[0,1] /[2,3] num[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: BinaryExpression[0,5] operator="/"
      left: Literal[0,1] value=1 raw="1"
      right: Literal[4,5] value=2 raw="2"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
1/2;
```
