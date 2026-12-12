## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] class[36,41] name[42,43] extends[44,51] name[52,53] {[54,55] name[56,67] ([67,68] )[68,69] {[70,71] super[72,77] ([77,78] )[78,79] }[80,81] }[82,83] }[84,85] }[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ClassDeclaration[0,87]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,87]
      body: MethodDefinition[20,85] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,85]
          body: BlockStatement[34,85]
            body: ClassDeclaration[36,83]
              id: Identifier[42,43] name="C"
              superClass: Identifier[52,53] name="D"
              body: ClassBody[54,83]
                body: MethodDefinition[56,81] kind="constructor"
                  key: Identifier[56,67] name="constructor"
                  value: FunctionExpression[67,81]
                    body: BlockStatement[70,81]
                      body: ExpressionStatement[72,79]
                        expression: CallExpression[72,79]
                          callee: Super[72,77]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    class C extends D {
      constructor() {
        super();
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){class C extends D{constructor(){super()}}}}
```

## prints {"mode":"copy"}: code

```
class A extends B { constructor() { class C extends D { constructor() { super() } } } }
```
