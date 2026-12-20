## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] return[17,23] function[24,32] name[33,35] ([35,36] )[36,37] {[38,39] }[39,40] /[41,42] num[42,44] /[44,45] name[45,46] }[47,48] )[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: FunctionExpression[1,48]
      body: BlockStatement[13,48]
        body: ReturnStatement[17,46]
          argument: BinaryExpression[24,46] operator="/"
            left: BinaryExpression[24,44] operator="/"
              left: FunctionExpression[24,40]
                id: Identifier[33,35] name="fn"
                body: BlockStatement[38,40]
              right: Literal[42,44] value=42 raw="42"
            right: Identifier[45,46] name="i"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return function fn() {} / 42 / i;
  }
);
```

## prints {"mode":"minify"}: code

```
(function(){return function fn(){}/42/i});
```

## prints {"mode":"copy"}: code

```
(function () {
  return function fn() {} /42/i
})

```
