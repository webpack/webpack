## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] ,[20,21] name[22,23] ,[23,24] name[25,26] ;[26,27] for[28,31] ([32,33] [[33,34] name[34,35] ,[35,36] name[37,38] ,[38,39] name[40,41] =[42,43] name[44,45] ][45,46] in[47,49] name[50,55] )[55,56] ;[56,57] }[58,59] ([59,60] )[60,61] )[61,62] ;[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[0,63]
    expression: CallExpression[1,61]
      callee: FunctionExpression[1,59]
        body: BlockStatement[13,59]
          body[0]: VariableDeclaration[15,27] kind="var"
            declarations[0]: VariableDeclarator[19,20]
              id: Identifier[19,20] name="a"
            declarations[1]: VariableDeclarator[22,23]
              id: Identifier[22,23] name="b"
            declarations[2]: VariableDeclarator[25,26]
              id: Identifier[25,26] name="c"
          body[1]: ForInStatement[28,57]
            left: ArrayPattern[33,46]
              elements[0]: Identifier[34,35] name="a"
              elements[1]: Identifier[37,38] name="b"
              elements[2]: AssignmentPattern[40,45]
                left: Identifier[40,41] name="c"
                right: Identifier[44,45] name="d"
            right: Identifier[50,55] name="array"
            body: EmptyStatement[56,57]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a, b, c;
    for ([a, b, c = d] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a,b,c;for([a,b,c=d]in array);})();
```

## prints {"mode":"copy"}: code

```
(function () { var a, b, c; for ([a, b, c = d] in array); }());
```
