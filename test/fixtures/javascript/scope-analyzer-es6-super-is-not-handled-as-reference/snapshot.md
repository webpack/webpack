## tokenizes: tokens

```
class[5,10] name[11,14] extends[15,22] name[23,26] {[27,28] name[34,45] ([45,46] )[46,47] {[48,49] super[56,61] ([61,62] )[62,63] ;[63,64] }[70,71] name[78,84] ([84,85] )[85,86] {[87,88] super[95,100] .[100,101] name[101,107] ([107,108] )[108,109] ;[109,110] }[116,117] }[122,123] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: ClassDeclaration[5,123]
    id: Identifier[11,14] name="Foo"
    superClass: Identifier[23,26] name="Bar"
    body: ClassBody[27,123]
      body[0]: MethodDefinition[34,71] kind="constructor"
        key: Identifier[34,45] name="constructor"
        value: FunctionExpression[45,71]
          body: BlockStatement[48,71]
            body: ExpressionStatement[56,64]
              expression: CallExpression[56,63]
                callee: Super[56,61]
      body[1]: MethodDefinition[78,117] kind="method"
        key: Identifier[78,84] name="method"
        value: FunctionExpression[84,117]
          body: BlockStatement[87,117]
            body: ExpressionStatement[95,110]
              expression: CallExpression[95,109]
                callee: MemberExpression[95,107]
                  object: Super[95,100]
                  property: Identifier[101,107] name="method"
```

## prints {"mode":"beautify"}: code

```
class Foo extends Bar {
  constructor() {
    super();
  }
  method() {
    super.method();
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo extends Bar{constructor(){super()}method(){super.method()}}
```

## prints {"mode":"copy"}: code

```

				class Foo extends Bar {
					constructor() {
						super();
					}

					method() {
						super.method();
					}
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    Foo [11,14]
    #2 class ClassDeclaration@5
      Foo [11,14]
      #3 function FunctionExpression@45
        arguments
      #4 function FunctionExpression@84
        arguments
free: Bar 23#2
```
