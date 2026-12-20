## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[12,13] return[13,19] num[28,30] }[30,31] )[31,32] ([32,33] )[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: CallExpression[0,34]
      callee: FunctionExpression[1,31]
        body: BlockStatement[12,31]
          body: ReturnStatement[13,30]
            argument: Literal[28,30] value=15 raw="15"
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
(function() {return         15})()

```
