## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] name[36,37] ,[37,38] name[39,40] =[41,42] num[43,45] ][46,47] =[48,49] name[50,55] ;[55,56] }[61,62] ([62,63] )[63,64] )[64,65] ;[65,66] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[5,66]
    expression: CallExpression[6,64]
      callee: FunctionExpression[6,62]
        body: BlockStatement[18,62]
          body: VariableDeclaration[25,56] kind="var"
            declarations: VariableDeclarator[29,55]
              id: ArrayPattern[29,47]
                elements[0]: Identifier[30,31] name="a"
                elements[1]: Identifier[33,34] name="b"
                elements[2]: Identifier[36,37] name="c"
                elements[3]: AssignmentPattern[39,45]
                  left: Identifier[39,40] name="d"
                  right: Literal[43,45] value=20 raw="20"
              init: Identifier[50,55] name="array"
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

				(function () {
					var [a, b, c, d = 20 ] = array;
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
      d [39,40] <- 39#2 39#2
free: array 50#2
```
