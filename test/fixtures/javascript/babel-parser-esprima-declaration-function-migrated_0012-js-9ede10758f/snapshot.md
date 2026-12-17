## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] }[12,13] )[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: FunctionExpression[1,13]
      body: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
(function () {});
```

## prints {"mode":"minify"}: code

```
(function(){});
```

## prints {"mode":"copy"}: code

```
(function(){})

```
