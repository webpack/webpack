## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] [[36,37] name[37,38] ,[38,39] name[40,41] =[42,43] name[44,45] ][45,46] =[47,48] name[49,50] ][51,52] =[53,54] name[55,60] ;[60,61] }[66,67] ([67,68] )[68,69] )[69,70] ;[70,71] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: ExpressionStatement[5,71]
    expression: CallExpression[6,69]
      callee: FunctionExpression[6,67]
        body: BlockStatement[18,67]
          body: VariableDeclaration[25,61] kind="var"
            declarations: VariableDeclarator[29,60]
              id: ArrayPattern[29,52]
                elements[0]: Identifier[30,31] name="a"
                elements[1]: Identifier[33,34] name="b"
                elements[2]: AssignmentPattern[36,50]
                  left: ArrayPattern[36,46]
                    elements[0]: Identifier[37,38] name="c"
                    elements[1]: AssignmentPattern[40,45]
                      left: Identifier[40,41] name="d"
                      right: Identifier[44,45] name="e"
                  right: Identifier[49,50] name="f"
              init: Identifier[55,60] name="array"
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

				(function () {
					var [a, b, [c, d = e] = f ] = array;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      a [30,31] <- 30#2
      b [33,34] <- 33#2
      c [37,38] <- 37#2 37#2
      d [40,41] <- 40#2 40#2 40#2
free: e 44#2, f 49#2, array 55#2
```
