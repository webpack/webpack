## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] name[36,37] ][37,38] =[39,40] name[41,46] ;[46,47] }[52,53] ([53,54] )[54,55] )[55,56] ;[56,57] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ExpressionStatement[5,57]
    expression: CallExpression[6,55]
      callee: FunctionExpression[6,53]
        body: BlockStatement[18,53]
          body: VariableDeclaration[25,47] kind="var"
            declarations: VariableDeclarator[29,46]
              id: ArrayPattern[29,38]
                elements[0]: Identifier[30,31] name="a"
                elements[1]: Identifier[33,34] name="b"
                elements[2]: Identifier[36,37] name="c"
              init: Identifier[41,46] name="array"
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

				(function () {
					var [a, b, c] = array;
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
      c [36,37] <- 36#2
free: array 41#2
```
