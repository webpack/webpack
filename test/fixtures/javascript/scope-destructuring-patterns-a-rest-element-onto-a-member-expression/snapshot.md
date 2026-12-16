## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] [[15,16] name[16,17] ,[17,18] name[19,20] ,[20,21] ...[22,25] name[25,28] .[28,29] name[29,33] ][33,34] =[35,36] name[37,42] ;[42,43] }[44,45] ([45,46] )[46,47] )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: CallExpression[1,47]
      callee: FunctionExpression[1,45]
        body: BlockStatement[13,45]
          body: ExpressionStatement[15,43]
            expression: AssignmentExpression[15,42] operator="="
              left: ArrayPattern[15,34]
                elements[0]: Identifier[16,17] name="a"
                elements[1]: Identifier[19,20] name="b"
                elements[2]: RestElement[22,33]
                  argument: MemberExpression[25,33]
                    object: Identifier[25,28] name="obj"
                    property: Identifier[29,33] name="rest"
              right: Identifier[37,42] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, ...obj.rest] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,...obj.rest]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { [a, b, ...obj.rest] = array; }());
```
