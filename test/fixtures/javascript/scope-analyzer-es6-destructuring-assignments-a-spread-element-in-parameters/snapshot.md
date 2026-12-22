## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] [[16,17] name[17,18] ,[18,19] name[20,21] ,[21,22] ...[23,26] name[26,30] ][30,31] ,[31,32] ...[33,36] name[36,41] )[41,42] {[43,44] }[49,50] ([50,51] name[51,56] )[56,57] )[57,58] ;[58,59] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExpressionStatement[5,59]
    expression: CallExpression[6,57]
      callee: FunctionExpression[6,50]
        params[0]: ArrayPattern[16,31]
          elements[0]: Identifier[17,18] name="a"
          elements[1]: Identifier[20,21] name="b"
          elements[2]: RestElement[23,30]
            argument: Identifier[26,30] name="rest"
        params[1]: RestElement[33,41]
          argument: Identifier[36,41] name="rest2"
        body: BlockStatement[43,50]
      arguments: Identifier[51,56] name="array"
```

## prints {"mode":"beautify"}: code

```
(function ([a, b, ...rest], ...rest2) {})(array);
```

## prints {"mode":"minify"}: code

```
(function([a,b,...rest],...rest2){})(array);
```

## prints {"mode":"copy"}: code

```

				(function ([a, b, ...rest], ...rest2) {
				}(array));
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      a [17,18]
      b [20,21]
      rest [26,30]
      rest2 [36,41]
free: array 51#1
```
