## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,21] ([21,22] )[22,23] {[24,25] name[26,27] ([27,28] ([28,29] )[29,30] =>[31,33] {[34,35] this[36,40] ;[40,41] }[42,43] )[43,44] ;[44,45] }[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,49]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,49]
      body: MethodDefinition[10,47] kind="constructor"
        key: Identifier[10,21] name="constructor"
        value: FunctionExpression[21,47]
          body: BlockStatement[24,47]
            body: ExpressionStatement[26,45]
              expression: CallExpression[26,44]
                callee: Identifier[26,27] name="t"
                arguments: ArrowFunctionExpression[28,43]
                  body: BlockStatement[34,43]
                    body: ExpressionStatement[36,41]
                      expression: ThisExpression[36,40]
```

## prints {"mode":"beautify"}: code

```
class C {
  constructor() {
    t(
      () => {
        this;
      }
    );
  }
}
```

## prints {"mode":"minify"}: code

```
class C{constructor(){t(()=>{this})}}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
class C{constructor(){t(()=>{})}}
```

## prints {"mode":"copy"}: code

```
class C { constructor() { t(() => { this; }); } }
```
