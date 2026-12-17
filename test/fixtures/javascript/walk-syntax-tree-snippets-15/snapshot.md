## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[15,17] ([17,18] this[18,22] )[22,23] ;[23,24] }[25,26] )[26,27] ([27,28] )[28,29] ;[29,30] ([31,32] ([32,33] )[33,34] =>[35,37] name[38,40] ([40,41] name[41,50] )[50,51] )[51,52] ([52,53] )[53,54] ;[54,55] ([56,57] function[57,65] ([66,67] name[67,68] )[68,69] {[70,71] name[72,74] ([74,75] name[75,76] )[76,77] ;[77,78] }[79,80] )[80,81] .[81,82] name[82,86] ([86,87] name[87,88] ,[88,89] num[90,91] )[91,92] ;[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: CallExpression[0,29]
      callee: FunctionExpression[1,26]
        body: BlockStatement[13,26]
          body: ExpressionStatement[15,24]
            expression: CallExpression[15,23]
              callee: Identifier[15,17] name="fn"
              arguments: ThisExpression[18,22]
  body[1]: ExpressionStatement[31,55]
    expression: CallExpression[31,54]
      callee: ArrowFunctionExpression[32,51] expression
        body: CallExpression[38,51]
          callee: Identifier[38,40] name="fn"
          arguments: Identifier[41,50] name="arguments"
  body[2]: ExpressionStatement[56,93]
    expression: CallExpression[56,92]
      callee: MemberExpression[56,86]
        object: FunctionExpression[57,80]
          params: Identifier[67,68] name="a"
          body: BlockStatement[70,80]
            body: ExpressionStatement[72,78]
              expression: CallExpression[72,77]
                callee: Identifier[72,74] name="fn"
                arguments: Identifier[75,76] name="a"
        property: Identifier[82,86] name="call"
      arguments[0]: Identifier[87,88] name="x"
      arguments[1]: Literal[90,91] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    fn(this);
  }
)();
(() => fn(arguments))();
(
  function (a) {
    fn(a);
  }
).call(x, 1);
```

## prints {"mode":"minify"}: code

```
(function(){fn(this)})();(()=>fn(arguments))();(function(a){fn(a)}).call(x,1);
```

## prints {"mode":"copy"}: code

```
(function () { fn(this); })(); (() => fn(arguments))(); (function (a) { fn(a); }).call(x, 1);
```
