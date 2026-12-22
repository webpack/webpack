## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] [[25,26] name[26,27] ,[27,28] name[29,30] ,[30,31] name[32,33] ][33,34] =[35,36] name[37,42] ;[42,43] }[48,49] ([49,50] )[50,51] )[51,52] ;[52,53] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExpressionStatement[5,53]
    expression: CallExpression[6,51]
      callee: FunctionExpression[6,49]
        body: BlockStatement[18,49]
          body: ExpressionStatement[25,43]
            expression: AssignmentExpression[25,42] operator="="
              left: ArrayPattern[25,34]
                elements[0]: Identifier[26,27] name="a"
                elements[1]: Identifier[29,30] name="b"
                elements[2]: Identifier[32,33] name="c"
              right: Identifier[37,42] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, c] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,c]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					[a, b, c] = array;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
free: a 26#2, b 29#2, c 32#2, array 37#2
```
