## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] ...[36,39] [[39,40] name[40,41] ,[41,42] name[43,44] ,[44,45] ...[46,49] name[49,53] ][53,54] ][54,55] =[56,57] name[58,63] ;[63,64] }[69,70] ([70,71] )[71,72] )[72,73] ;[73,74] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[5,74]
    expression: CallExpression[6,72]
      callee: FunctionExpression[6,70]
        body: BlockStatement[18,70]
          body: VariableDeclaration[25,64] kind="var"
            declarations: VariableDeclarator[29,63]
              id: ArrayPattern[29,55]
                elements[0]: Identifier[30,31] name="a"
                elements[1]: Identifier[33,34] name="b"
                elements[2]: RestElement[36,54]
                  argument: ArrayPattern[39,54]
                    elements[0]: Identifier[40,41] name="c"
                    elements[1]: Identifier[43,44] name="d"
                    elements[2]: RestElement[46,53]
                      argument: Identifier[49,53] name="rest"
              init: Identifier[58,63] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, ...[c, d, ...rest]] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,...[c,d,...rest]]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var [a, b, ...[c, d, ...rest]] = array;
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
      c [40,41] <- 40#2
      d [43,44] <- 43#2
      rest [49,53] <- 49#2
free: array 58#2
```
