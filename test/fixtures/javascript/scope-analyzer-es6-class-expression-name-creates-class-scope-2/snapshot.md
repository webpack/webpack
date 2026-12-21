## tokenizes: tokens

```
([5,6] class[6,11] extends[12,19] name[20,24] {[25,26] name[32,43] ([43,44] )[44,45] {[46,47] }[53,54] }[59,60] )[60,61] ;[61,62] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ExpressionStatement[5,62]
    expression: ClassExpression[6,60]
      superClass: Identifier[20,24] name="Base"
      body: ClassBody[25,60]
        body: MethodDefinition[32,54] kind="constructor"
          key: Identifier[32,43] name="constructor"
          value: FunctionExpression[43,54]
            body: BlockStatement[46,54]
```

## prints {"mode":"beautify"}: code

```
(
  class extends Base {
    constructor() {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class extends Base{constructor(){}});
```

## prints {"mode":"copy"}: code

```

				(class extends Base {
					constructor() {
					}
				});
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 class ClassExpression@6
      #3 function FunctionExpression@43
        arguments
free: Base 20#2
```
