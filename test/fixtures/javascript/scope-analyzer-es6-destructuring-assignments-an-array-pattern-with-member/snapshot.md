## tokenizes: tokens

```
([5,6] function[6,14] ([15,16] )[16,17] {[18,19] var[25,28] name[29,32] ;[32,33] [[39,40] name[40,43] .[43,44] name[44,45] ,[45,46] name[47,50] .[50,51] name[51,52] ,[52,53] name[54,57] .[57,58] name[58,59] ][59,60] =[61,62] name[63,68] ;[68,69] }[74,75] ([75,76] )[76,77] )[77,78] ;[78,79] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: ExpressionStatement[5,79]
    expression: CallExpression[6,77]
      callee: FunctionExpression[6,75]
        body: BlockStatement[18,75]
          body[0]: VariableDeclaration[25,33] kind="var"
            declarations: VariableDeclarator[29,32]
              id: Identifier[29,32] name="obj"
          body[1]: ExpressionStatement[39,69]
            expression: AssignmentExpression[39,68] operator="="
              left: ArrayPattern[39,60]
                elements[0]: MemberExpression[40,45]
                  object: Identifier[40,43] name="obj"
                  property: Identifier[44,45] name="a"
                elements[1]: MemberExpression[47,52]
                  object: Identifier[47,50] name="obj"
                  property: Identifier[51,52] name="b"
                elements[2]: MemberExpression[54,59]
                  object: Identifier[54,57] name="obj"
                  property: Identifier[58,59] name="c"
              right: Identifier[63,68] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var obj;
    [obj.a, obj.b, obj.c] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var obj;[obj.a,obj.b,obj.c]=array})();
```

## prints {"mode":"copy"}: code

```

				(function () {
					var obj;
					[obj.a, obj.b, obj.c] = array;
				}());
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 function FunctionExpression@6
      arguments
      obj [29,32] <- 40#2 47#2 54#2
free: array 63#2
```
