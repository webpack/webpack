## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] [[19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,27] ][27,28] =[29,30] name[31,36] ;[36,37] }[38,39] ([39,40] )[40,41] )[41,42] ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: CallExpression[1,41]
      callee: FunctionExpression[1,39]
        body: BlockStatement[13,39]
          body: VariableDeclaration[15,37] kind="var"
            declarations: VariableDeclarator[19,36]
              id: ArrayPattern[19,28]
                elements[0]: Identifier[20,21] name="a"
                elements[1]: Identifier[23,24] name="b"
                elements[2]: Identifier[26,27] name="c"
              init: Identifier[31,36] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, c] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,c]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var [a, b, c] = array; }());
```
