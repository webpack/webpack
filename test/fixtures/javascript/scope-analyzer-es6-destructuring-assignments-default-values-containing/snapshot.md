## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] name[36,37] ,[37,38] name[39,40] =[41,42] name[43,44] ][45,46] =[47,48] name[49,54] ;[54,55] }[60,61] ([61,62] )[62,63] )[63,64] ;[64,65] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[5,65]
    expression: CallExpression[6,63]
      callee: FunctionExpression[6,61]
        body: BlockStatement[18,61]
          body: VariableDeclaration[25,55] kind="var"
            declarations: VariableDeclarator[29,54]
              id: ArrayPattern[29,46]
                elements[0]: Identifier[30,31] name="a"
                elements[1]: Identifier[33,34] name="b"
                elements[2]: Identifier[36,37] name="c"
                elements[3]: AssignmentPattern[39,44]
                  left: Identifier[39,40] name="d"
                  right: Identifier[43,44] name="e"
              init: Identifier[49,54] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, c, d = e] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,c,d=e]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var [a, b, c, d = e ] = array;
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
free: e 43#2, array 49#2
```
