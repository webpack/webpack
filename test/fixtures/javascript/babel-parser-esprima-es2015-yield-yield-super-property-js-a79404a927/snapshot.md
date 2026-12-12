## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,21] ([21,22] )[22,23] {[24,25] super[26,31] .[31,32] name[32,37] }[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,41]
      body: MethodDefinition[20,39] kind="method"
        key: Identifier[20,21] name="X"
        value: FunctionExpression[21,39]
          body: BlockStatement[24,39]
            body: ExpressionStatement[26,37]
              expression: MemberExpression[26,37]
                object: Super[26,31]
                property: Identifier[32,37] name="yield"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  X() {
    super.yield;
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{X(){super.yield}}
```

## prints {"mode":"copy"}: code

```
class A extends B { X() { super.yield } }

```
