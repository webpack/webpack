## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] ([36,37] )[37,38] =>[39,41] super[42,47] ([47,48] )[48,49] }[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ClassDeclaration[0,53]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,53]
      body: MethodDefinition[20,51] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,51]
          body: BlockStatement[34,51]
            body: ExpressionStatement[36,49]
              expression: ArrowFunctionExpression[36,49] expression
                body: CallExpression[42,49]
                  callee: Super[42,47]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    () => super();
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){()=>super()}}
```

## prints {"mode":"copy"}: code

```
class A extends B { constructor() { () => super() } }
```
