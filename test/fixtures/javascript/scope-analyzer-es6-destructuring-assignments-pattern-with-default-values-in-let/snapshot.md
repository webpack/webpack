## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] for[25,28] ([29,30] name[30,33] [[34,35] name[35,36] ,[36,37] name[38,39] ,[39,40] name[41,42] =[43,44] name[45,46] ][46,47] in[48,50] name[51,56] )[56,57] ;[57,58] }[63,64] ([64,65] )[65,66] )[66,67] ;[67,68] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: ExpressionStatement[5,68]
    expression: CallExpression[6,66]
      callee: FunctionExpression[6,64]
        body: BlockStatement[18,64]
          body: ForInStatement[25,58]
            left: VariableDeclaration[30,47] kind="let"
              declarations: VariableDeclarator[34,47]
                id: ArrayPattern[34,47]
                  elements[0]: Identifier[35,36] name="a"
                  elements[1]: Identifier[38,39] name="b"
                  elements[2]: AssignmentPattern[41,46]
                    left: Identifier[41,42] name="c"
                    right: Identifier[45,46] name="d"
            right: Identifier[51,56] name="array"
            body: EmptyStatement[57,58]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (let [a, b, c = d] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(let[a,b,c=d]in array);})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					for (let [a, b, c = d] in array);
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
        c [41,42] <- 41#3 41#3
free: d 45#3, array 51#3
```
