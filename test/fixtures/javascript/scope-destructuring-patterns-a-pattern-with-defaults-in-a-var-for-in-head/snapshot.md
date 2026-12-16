## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] for[15,18] ([19,20] var[20,23] [[24,25] name[25,26] ,[26,27] name[28,29] ,[29,30] name[31,32] =[33,34] name[35,36] ][36,37] in[38,40] name[41,46] )[46,47] ;[47,48] }[49,50] ([50,51] )[51,52] )[52,53] ;[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: CallExpression[1,52]
      callee: FunctionExpression[1,50]
        body: BlockStatement[13,50]
          body: ForInStatement[15,48]
            left: VariableDeclaration[20,37] kind="var"
              declarations: VariableDeclarator[24,37]
                id: ArrayPattern[24,37]
                  elements[0]: Identifier[25,26] name="a"
                  elements[1]: Identifier[28,29] name="b"
                  elements[2]: AssignmentPattern[31,36]
                    left: Identifier[31,32] name="c"
                    right: Identifier[35,36] name="d"
            right: Identifier[41,46] name="array"
            body: EmptyStatement[47,48]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var [a, b, c = d] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(var[a,b,c=d]in array);})();
```

## prints {"mode":"copy"}: code

```
(function () { for (var [a, b, c = d] in array); }());
```
