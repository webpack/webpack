## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] ;[36,37] for[43,46] ([47,48] [[48,49] name[49,50] ,[50,51] name[52,53] ,[53,54] name[55,56] =[57,58] name[59,60] ][60,61] in[62,64] name[65,70] )[70,71] ;[71,72] }[77,78] ([78,79] )[79,80] )[80,81] ;[81,82] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body: ExpressionStatement[5,82]
    expression: CallExpression[6,80]
      callee: FunctionExpression[6,78]
        body: BlockStatement[18,78]
          body[0]: VariableDeclaration[25,37] kind="var"
            declarations[0]: VariableDeclarator[29,30]
              id: Identifier[29,30] name="a"
            declarations[1]: VariableDeclarator[32,33]
              id: Identifier[32,33] name="b"
            declarations[2]: VariableDeclarator[35,36]
              id: Identifier[35,36] name="c"
          body[1]: ForInStatement[43,72]
            left: ArrayPattern[48,61]
              elements[0]: Identifier[49,50] name="a"
              elements[1]: Identifier[52,53] name="b"
              elements[2]: AssignmentPattern[55,60]
                left: Identifier[55,56] name="c"
                right: Identifier[59,60] name="d"
            right: Identifier[65,70] name="array"
            body: EmptyStatement[71,72]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a, b, c;
    for ([a, b, c = d] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a,b,c;for([a,b,c=d]in array);})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var a, b, c;
					for ([a, b, c = d] in array);
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      a [29,30] <- 49#2
      b [32,33] <- 52#2
      c [35,36] <- 55#2 55#2
free: d 59#2, array 65#2
```
