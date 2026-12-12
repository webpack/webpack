## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[24,35] ([35,36] )[36,37] {[38,39] super[48,53] ([53,54] )[54,55] ;[55,56] }[61,62] }[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ClassDeclaration[0,64]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,64]
      body: MethodDefinition[24,62] kind="constructor"
        key: Identifier[24,35] name="constructor"
        value: FunctionExpression[35,62]
          body: BlockStatement[38,62]
            body: ExpressionStatement[48,56]
              expression: CallExpression[48,55]
                callee: Super[48,53]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    super();
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){super()}}
```

## prints {"mode":"copy"}: code

```
class A extends B {
    constructor() {
        super();
    }
}

```
