## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] )[23,24] {[24,25] }[25,26] return[26,32] name[33,34] }[34,35] )[35,36] ([36,37] )[37,38] ,[38,39] ([39,40] function[40,48] ([48,49] ...[49,52] name[52,53] )[53,54] {[54,55] return[55,61] name[62,63] }[63,64] )[64,65] ([65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,67]
    expression: SequenceExpression[0,67]
      expressions[0]: CallExpression[0,38]
        callee: FunctionExpression[1,35]
          body: BlockStatement[11,35]
            body[0]: FunctionDeclaration[12,26]
              id: Identifier[21,22] name="t"
              body: BlockStatement[24,26]
            body[1]: ReturnStatement[26,34]
              argument: Identifier[33,34] name="t"
      expressions[1]: CallExpression[39,67]
        callee: FunctionExpression[40,64]
          params: RestElement[49,53]
            argument: Identifier[52,53] name="r"
          body: BlockStatement[54,64]
            body: ReturnStatement[55,63]
              argument: Identifier[62,63] name="r"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function t() {}
    return t;
  }
)(),
function (...r) {
  return r;
}();
```

## prints {"mode":"minify"}: code

```
(function(){function t(){}return t})(),function(...r){return r}();
```

## prints {"mode":"copy"}: code

```
(function(){function t(){}return t})(),(function(...r){return r})()
```
