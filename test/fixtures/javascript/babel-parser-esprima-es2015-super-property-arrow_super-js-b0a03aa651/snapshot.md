## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[24,35] ([35,36] )[36,37] {[38,39] ([48,49] )[49,50] =>[51,53] super[54,59] ([59,60] )[60,61] }[66,67] }[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ClassDeclaration[0,69]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,69]
      body: MethodDefinition[24,67] kind="constructor"
        key: Identifier[24,35] name="constructor"
        value: FunctionExpression[35,67]
          body: BlockStatement[38,67]
            body: ExpressionStatement[48,61]
              expression: ArrowFunctionExpression[48,61] expression
                body: CallExpression[54,61]
                  callee: Super[54,59]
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
class A extends B {
    constructor() {
        () => super()
    }
}

```
