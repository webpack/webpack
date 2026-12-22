## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] [[16,17] name[17,18] ,[18,19] name[20,21] ,[21,22] name[23,24] ][24,25] )[25,26] {[27,28] }[33,34] ([34,35] name[35,40] )[40,41] )[41,42] ;[42,43] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[5,43]
    expression: CallExpression[6,41]
      callee: FunctionExpression[6,34]
        params: ArrayPattern[16,25]
          elements[0]: Identifier[17,18] name="a"
          elements[1]: Identifier[20,21] name="b"
          elements[2]: Identifier[23,24] name="c"
        body: BlockStatement[27,34]
      arguments: Identifier[35,40] name="array"
```

## prints {"mode":"beautify"}: code

```
(function ([a, b, c]) {})(array);
```

## prints {"mode":"minify"}: code

```
(function([a,b,c]){})(array);
```

## prints {"mode":"copy"}: code

```

				(function ([a, b, c]) {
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
      c [23,24]
free: array 35#1
```
