## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] for[15,18] ([19,20] var[20,23] [[24,25] name[25,26] ,[26,27] name[28,29] ,[29,30] name[31,32] ][32,33] in[34,36] name[37,42] )[42,43] ;[43,44] }[45,46] ([46,47] )[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: CallExpression[1,48]
      callee: FunctionExpression[1,46]
        body: BlockStatement[13,46]
          body: ForInStatement[15,44]
            left: VariableDeclaration[20,33] kind="var"
              declarations: VariableDeclarator[24,33]
                id: ArrayPattern[24,33]
                  elements[0]: Identifier[25,26] name="a"
                  elements[1]: Identifier[28,29] name="b"
                  elements[2]: Identifier[31,32] name="c"
            right: Identifier[37,42] name="array"
            body: EmptyStatement[43,44]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var [a, b, c] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(var[a,b,c]in array);})();
```

## prints {"mode":"copy"}: code

```
(function () { for (var [a, b, c] in array); }());
```
