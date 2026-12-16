## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] [[15,16] name[16,17] ,[17,18] name[19,20] ,[20,21] name[22,23] ][23,24] =[25,26] name[27,32] ;[32,33] }[34,35] ([35,36] )[36,37] )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[1,37]
      callee: FunctionExpression[1,35]
        body: BlockStatement[13,35]
          body: ExpressionStatement[15,33]
            expression: AssignmentExpression[15,32] operator="="
              left: ArrayPattern[15,24]
                elements[0]: Identifier[16,17] name="a"
                elements[1]: Identifier[19,20] name="b"
                elements[2]: Identifier[22,23] name="c"
              right: Identifier[27,32] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, c] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,c]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { [a, b, c] = array; }());
```
