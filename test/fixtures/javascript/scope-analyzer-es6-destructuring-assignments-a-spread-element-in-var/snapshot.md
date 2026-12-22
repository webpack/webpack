## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] [[29,30] name[30,31] ,[31,32] name[33,34] ,[34,35] ...[36,39] name[39,43] ][43,44] =[45,46] name[47,52] ;[52,53] }[58,59] ([59,60] )[60,61] )[61,62] ;[62,63] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[5,63]
    expression: CallExpression[6,61]
      callee: FunctionExpression[6,59]
        body: BlockStatement[18,59]
          body: VariableDeclaration[25,53] kind="var"
            declarations: VariableDeclarator[29,52]
              id: ArrayPattern[29,44]
                elements[0]: Identifier[30,31] name="a"
                elements[1]: Identifier[33,34] name="b"
                elements[2]: RestElement[36,43]
                  argument: Identifier[39,43] name="rest"
              init: Identifier[47,52] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var [a, b, ...rest] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var[a,b,...rest]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var [a, b, ...rest] = array;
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
      rest [39,43] <- 39#2
free: array 47#2
```
