## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] for[25,28] ([29,30] name[30,33] [[34,35] name[35,36] ,[36,37] [[38,39] name[39,40] ,[40,41] name[42,43] =[44,45] name[46,47] ][47,48] =[49,50] name[51,52] ][52,53] in[54,56] name[57,62] )[62,63] ;[63,64] }[69,70] ([70,71] )[71,72] )[72,73] ;[73,74] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[5,74]
    expression: CallExpression[6,72]
      callee: FunctionExpression[6,70]
        body: BlockStatement[18,70]
          body: ForInStatement[25,64]
            left: VariableDeclaration[30,53] kind="let"
              declarations: VariableDeclarator[34,53]
                id: ArrayPattern[34,53]
                  elements[0]: Identifier[35,36] name="a"
                  elements[1]: AssignmentPattern[38,52]
                    left: ArrayPattern[38,48]
                      elements[0]: Identifier[39,40] name="b"
                      elements[1]: AssignmentPattern[42,47]
                        left: Identifier[42,43] name="c"
                        right: Identifier[46,47] name="d"
                    right: Identifier[51,52] name="e"
            right: Identifier[57,62] name="array"
            body: EmptyStatement[63,64]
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

				(function () {
					for (let [a, [b, c = d] = e] in array);
				}());
			
```
