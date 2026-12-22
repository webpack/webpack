## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] name[29,32] ;[32,33] for[39,42] ([43,44] [[44,45] name[45,48] .[48,49] name[49,50] ,[50,51] name[52,55] .[55,56] name[56,57] ,[57,58] name[59,62] .[62,63] name[63,64] =[65,66] name[67,68] ][68,69] in[70,72] name[73,78] )[78,79] ;[79,80] }[85,86] ([86,87] )[87,88] )[88,89] ;[89,90] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[5,90]
    expression: CallExpression[6,88]
      callee: FunctionExpression[6,86]
        body: BlockStatement[18,86]
          body[0]: VariableDeclaration[25,33] kind="var"
            declarations: VariableDeclarator[29,32]
              id: Identifier[29,32] name="obj"
          body[1]: ForInStatement[39,80]
            left: ArrayPattern[44,69]
              elements[0]: MemberExpression[45,50]
                object: Identifier[45,48] name="obj"
                property: Identifier[49,50] name="a"
              elements[1]: MemberExpression[52,57]
                object: Identifier[52,55] name="obj"
                property: Identifier[56,57] name="b"
              elements[2]: AssignmentPattern[59,68]
                left: MemberExpression[59,64]
                  object: Identifier[59,62] name="obj"
                  property: Identifier[63,64] name="c"
                right: Identifier[67,68] name="d"
            right: Identifier[73,78] name="array"
            body: EmptyStatement[79,80]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var obj;
    for ([obj.a, obj.b, obj.c = d] in array) ;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var obj;for([obj.a,obj.b,obj.c=d]in array);})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var obj;
					for ([obj.a, obj.b, obj.c = d] in array);
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      obj [29,32] <- 45#2 52#2 59#2
free: d 67#2, array 73#2
```
