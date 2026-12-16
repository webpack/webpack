## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[12,18] num[26,28] }[28,29] )[29,30] ([30,31] )[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,32]
      callee: FunctionExpression[1,29]
        body: BlockStatement[11,29]
          body: ReturnStatement[12,28]
            argument: Literal[26,28] value=15 raw="15"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return 15;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){return 15})();
```

## prints {"mode":"copy"}: code

```
(function(){return        15})()

```
