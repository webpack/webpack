## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] }[14,15] /[16,17] num[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: BinaryExpression[1,19] operator="/"
      left: FunctionExpression[1,15]
        body: BlockStatement[13,15]
      right: Literal[18,19] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(function () {}) / 1;
```

## prints {"mode":"minify"}: code

```
(function(){})/1;
```

## prints {"mode":"copy"}: code

```
(function () {} / 1)
```
