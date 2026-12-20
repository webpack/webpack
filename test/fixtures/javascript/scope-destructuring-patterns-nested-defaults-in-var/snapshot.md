## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] [[19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] [[26,27] name[27,28] ,[28,29] name[30,31] =[32,33] name[34,35] ][35,36] =[37,38] name[39,40] ][40,41] =[42,43] name[44,49] ;[49,50] }[51,52] ([52,53] )[53,54] )[54,55] ;[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: CallExpression[1,54]
      callee: FunctionExpression[1,52]
        body: BlockStatement[13,52]
          body: VariableDeclaration[15,50] kind="var"
            declarations: VariableDeclarator[19,49]
              id: ArrayPattern[19,41]
                elements[0]: Identifier[20,21] name="a"
                elements[1]: Identifier[23,24] name="b"
                elements[2]: AssignmentPattern[26,40]
                  left: ArrayPattern[26,36]
                    elements[0]: Identifier[27,28] name="c"
                    elements[1]: AssignmentPattern[30,35]
                      left: Identifier[30,31] name="d"
                      right: Identifier[34,35] name="e"
                  right: Identifier[39,40] name="f"
              init: Identifier[44,49] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, [c, d = e] = f] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,[c,d=e]=f]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var [a, b, [c, d = e] = f] = array; }());
```
