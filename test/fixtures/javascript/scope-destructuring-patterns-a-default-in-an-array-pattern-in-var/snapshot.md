## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] [[19,20] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,27] ,[27,28] name[29,30] =[31,32] num[33,35] ][35,36] =[37,38] name[39,44] ;[44,45] }[46,47] ([47,48] )[48,49] )[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: CallExpression[1,49]
      callee: FunctionExpression[1,47]
        body: BlockStatement[13,47]
          body: VariableDeclaration[15,45] kind="var"
            declarations: VariableDeclarator[19,44]
              id: ArrayPattern[19,36]
                elements[0]: Identifier[20,21] name="a"
                elements[1]: Identifier[23,24] name="b"
                elements[2]: Identifier[26,27] name="c"
                elements[3]: AssignmentPattern[29,35]
                  left: Identifier[29,30] name="d"
                  right: Literal[33,35] value=20 raw="20"
              init: Identifier[39,44] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, c, d = 20] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,c,d=20]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var [a, b, c, d = 20] = array; }());
```
