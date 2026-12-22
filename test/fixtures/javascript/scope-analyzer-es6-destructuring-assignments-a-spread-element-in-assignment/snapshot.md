## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] [[25,26] name[26,27] ,[27,28] name[29,30] ,[30,31] ...[32,35] name[35,39] ][39,40] =[41,42] name[43,48] ;[48,49] }[54,55] ([55,56] )[56,57] )[57,58] ;[58,59] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[5,59]
    expression: CallExpression[6,57]
      callee: FunctionExpression[6,55]
        body: BlockStatement[18,55]
          body: ExpressionStatement[25,49]
            expression: AssignmentExpression[25,48] operator="="
              left: ArrayPattern[25,40]
                elements[0]: Identifier[26,27] name="a"
                elements[1]: Identifier[29,30] name="b"
                elements[2]: RestElement[32,39]
                  argument: Identifier[35,39] name="rest"
              right: Identifier[43,48] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, ...rest] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,...rest]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					[a, b, ...rest] = array;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
free: a 26#2, b 29#2, rest 35#2, array 43#2
```
