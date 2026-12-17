## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] [[19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] ...[26,29] name[29,33] ][33,34] =[35,36] name[37,42] ;[42,43] }[44,45] ([45,46] )[46,47] )[47,48] ;[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,49]
    expression: CallExpression[1,47]
      callee: FunctionExpression[1,45]
        body: BlockStatement[13,45]
          body: VariableDeclaration[15,43] kind="var"
            declarations: VariableDeclarator[19,42]
              id: ArrayPattern[19,34]
                elements[0]: Identifier[20,21] name="a"
                elements[1]: Identifier[23,24] name="b"
                elements[2]: RestElement[26,33]
                  argument: Identifier[29,33] name="rest"
              init: Identifier[37,42] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, ...rest] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,...rest]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var [a, b, ...rest] = array; }());
```
