## tokenizes: tokens

```
class[5,10] name[11,12] {[13,14] name[20,31] ([31,32] )[32,33] {[34,35] new[42,45] .[45,46] name[46,52] ;[52,53] }[59,60] }[65,66] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ClassDeclaration[5,66]
    id: Identifier[11,12] name="A"
    body: ClassBody[13,66]
      body: MethodDefinition[20,60] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,60]
          body: BlockStatement[34,60]
            body: ExpressionStatement[42,53]
              expression: MetaProperty[42,52]
                meta: Identifier[42,45] name="new"
                property: Identifier[46,52] name="target"
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {
    new.target;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){new.target}}
```

## prints {"mode":"copy"}: code

```

				class A {
					constructor() {
						new.target;
					}
				}
			
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    A [11,12]
    #2 class ClassDeclaration@5
      A [11,12]
      #3 function FunctionExpression@31
        arguments
```
