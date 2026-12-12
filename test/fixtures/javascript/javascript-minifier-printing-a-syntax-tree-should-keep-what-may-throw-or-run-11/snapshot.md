## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] name[36,37] ([37,38] ([38,39] )[39,40] =>[41,43] {[44,45] this[46,50] ;[50,51] }[52,53] )[53,54] ;[54,55] super[56,61] ([61,62] )[62,63] ;[63,64] }[65,66] }[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: ClassDeclaration[0,68]
    id: Identifier[6,7] name="C"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,68]
      body: MethodDefinition[20,66] kind="constructor"
        key: Identifier[20,31] name="constructor"
        value: FunctionExpression[31,66]
          body: BlockStatement[34,66]
            body[0]: ExpressionStatement[36,55]
              expression: CallExpression[36,54]
                callee: Identifier[36,37] name="t"
                arguments: ArrowFunctionExpression[38,53]
                  body: BlockStatement[44,53]
                    body: ExpressionStatement[46,51]
                      expression: ThisExpression[46,50]
            body[1]: ExpressionStatement[56,64]
              expression: CallExpression[56,63]
                callee: Super[56,61]
```

## prints {"mode":"beautify"}: code

```
class C extends B {
  constructor() {
    t(
      () => {
        this;
      }
    );
    super();
  }
}
```

## prints {"mode":"minify"}: code

```
class C extends B{constructor(){t(()=>{this});super()}}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
class C extends B{constructor(){t(()=>{this}),super()}}
```

## prints {"mode":"copy"}: code

```
class C extends B { constructor() { t(() => { this; }); super(); } }
```
