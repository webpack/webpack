## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] for[15,18] ([19,20] name[20,23] [[24,25] name[25,26] ,[26,27] [[28,29] name[29,30] ,[30,31] name[32,33] =[34,35] name[36,37] ][37,38] =[39,40] name[41,42] ][42,43] in[44,46] name[47,52] )[52,53] ;[53,54] }[55,56] ([56,57] )[57,58] )[58,59] ;[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ExpressionStatement[0,60]
    expression: CallExpression[1,58]
      callee: FunctionExpression[1,56]
        body: BlockStatement[13,56]
          body: ForInStatement[15,54]
            left: VariableDeclaration[20,43] kind="let"
              declarations: VariableDeclarator[24,43]
                id: ArrayPattern[24,43]
                  elements[0]: Identifier[25,26] name="a"
                  elements[1]: AssignmentPattern[28,42]
                    left: ArrayPattern[28,38]
                      elements[0]: Identifier[29,30] name="b"
                      elements[1]: AssignmentPattern[32,37]
                        left: Identifier[32,33] name="c"
                        right: Identifier[36,37] name="d"
                    right: Identifier[41,42] name="e"
            right: Identifier[47,52] name="array"
            body: EmptyStatement[53,54]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (let [a, [b, c = d] = e] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(let[a,[b,c=d]=e]in array);})();
```

## prints {"mode":"copy"}: code

```
(function () { for (let [a, [b, c = d] = e] in array); }());
```
