## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] for[25,28] ([29,30] name[30,33] [[34,35] name[35,36] ,[36,37] name[38,39] ,[39,40] name[41,42] ][42,43] in[44,46] name[47,52] )[52,53] ;[53,54] }[59,60] ([60,61] )[61,62] )[62,63] ;[63,64] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: ExpressionStatement[5,64]
    expression: CallExpression[6,62]
      callee: FunctionExpression[6,60]
        body: BlockStatement[18,60]
          body: ForInStatement[25,54]
            left: VariableDeclaration[30,43] kind="let"
              declarations: VariableDeclarator[34,43]
                id: ArrayPattern[34,43]
                  elements[0]: Identifier[35,36] name="a"
                  elements[1]: Identifier[38,39] name="b"
                  elements[2]: Identifier[41,42] name="c"
            right: Identifier[47,52] name="array"
            body: EmptyStatement[53,54]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (let [a, b, c] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(let[a,b,c]in array);})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					for (let [a, b, c] in array);
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      #3 for ForInStatement@25
        a [35,36] <- 35#3
        b [38,39] <- 38#3
        c [41,42] <- 41#3
free: array 47#3
```
