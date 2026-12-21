## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] [[25,26] name[26,27] ,[27,28] name[29,30] ,[30,31] ...[32,35] [[35,36] name[36,37] ,[37,38] name[39,40] ,[40,41] ...[42,45] name[45,49] ][49,50] ][50,51] =[52,53] name[54,59] ;[59,60] }[65,66] ([66,67] )[67,68] )[68,69] ;[69,70] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[5,70]
    expression: CallExpression[6,68]
      callee: FunctionExpression[6,66]
        body: BlockStatement[18,66]
          body: ExpressionStatement[25,60]
            expression: AssignmentExpression[25,59] operator="="
              left: ArrayPattern[25,51]
                elements[0]: Identifier[26,27] name="a"
                elements[1]: Identifier[29,30] name="b"
                elements[2]: RestElement[32,50]
                  argument: ArrayPattern[35,50]
                    elements[0]: Identifier[36,37] name="c"
                    elements[1]: Identifier[39,40] name="d"
                    elements[2]: RestElement[42,49]
                      argument: Identifier[45,49] name="rest"
              right: Identifier[54,59] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    [a, b, ...[c, d, ...rest]] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){[a,b,...[c,d,...rest]]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					[a, b, ...[c, d, ...rest]] = array;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
free: a 26#2, b 29#2, c 36#2, d 39#2, rest 45#2, array 54#2
```
