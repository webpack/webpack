## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] [[25,26] name[26,27] ,[27,28] name[29,30] ,[30,31] ...[32,35] name[35,38] .[38,39] name[39,43] ][43,44] =[45,46] name[47,52] ;[52,53] }[58,59] ([59,60] )[60,61] )[61,62] ;[62,63] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[5,63]
    expression: CallExpression[6,61]
      callee: FunctionExpression[6,59]
        body: BlockStatement[18,59]
          body: ExpressionStatement[25,53]
            expression: AssignmentExpression[25,52] operator="="
              left: ArrayPattern[25,44]
                elements[0]: Identifier[26,27] name="a"
                elements[1]: Identifier[29,30] name="b"
                elements[2]: RestElement[32,43]
                  argument: MemberExpression[35,43]
                    object: Identifier[35,38] name="obj"
                    property: Identifier[39,43] name="rest"
              right: Identifier[47,52] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, ...obj.rest] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,...obj.rest]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					[a, b, ...obj.rest] = array;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
free: a 26#2, b 29#2, obj 35#2, array 47#2
```
