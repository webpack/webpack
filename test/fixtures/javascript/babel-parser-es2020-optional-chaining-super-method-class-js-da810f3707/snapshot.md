## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[24,35] ([35,36] )[36,37] {[37,38] super[47,52] ([52,53] )[53,54] ?.[54,56] name[56,57] ;[57,58] }[63,64] }[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ClassDeclaration[0,66]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,66]
      body: MethodDefinition[24,64] kind="constructor"
        key: Identifier[24,35] name="constructor"
        value: FunctionExpression[35,64]
          body: BlockStatement[37,64]
            body: ExpressionStatement[47,58]
              expression: ChainExpression[47,57]
                expression: MemberExpression[47,57] optional
                  object: CallExpression[47,54]
                    callee: Super[47,52]
                  property: Identifier[56,57] name="b"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  constructor() {
    super()?.b;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{constructor(){super()?.b}}
```

## prints {"mode":"copy"}: code

```
class A extends B {
    constructor(){
        super()?.b;
    }
}

```
