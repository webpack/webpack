## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] [[15,16] name[16,17] ,[17,18] name[19,20] ,[20,21] ...[22,25] name[25,29] ][29,30] =[31,32] name[33,38] ;[38,39] }[40,41] ([41,42] )[42,43] )[43,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[1,43]
      callee: FunctionExpression[1,41]
        body: BlockStatement[13,41]
          body: ExpressionStatement[15,39]
            expression: AssignmentExpression[15,38] operator="="
              left: ArrayPattern[15,30]
                elements[0]: Identifier[16,17] name="a"
                elements[1]: Identifier[19,20] name="b"
                elements[2]: RestElement[22,29]
                  argument: Identifier[25,29] name="rest"
              right: Identifier[33,38] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, ...rest] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,...rest]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { [a, b, ...rest] = array; }());
```
