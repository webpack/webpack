## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] [[19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,27] ,[27,28] name[29,30] =[31,32] name[33,34] ][34,35] =[36,37] name[38,43] ;[43,44] }[45,46] ([46,47] )[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: CallExpression[1,48]
      callee: FunctionExpression[1,46]
        body: BlockStatement[13,46]
          body: VariableDeclaration[15,44] kind="var"
            declarations: VariableDeclarator[19,43]
              id: ArrayPattern[19,35]
                elements[0]: Identifier[20,21] name="a"
                elements[1]: Identifier[23,24] name="b"
                elements[2]: Identifier[26,27] name="c"
                elements[3]: AssignmentPattern[29,34]
                  left: Identifier[29,30] name="d"
                  right: Identifier[33,34] name="e"
              init: Identifier[38,43] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, c, d = e] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,c,d=e]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var [a, b, c, d = e] = array; }());
```
