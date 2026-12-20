## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[24,27] ([27,28] )[28,29] {[30,31] new[40,43] super[44,49] .[49,50] name[50,53] ([53,54] )[54,55] }[60,61] }[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: ClassDeclaration[0,63]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,63]
      body: MethodDefinition[24,61] kind="method"
        key: Identifier[24,27] name="foo"
        value: FunctionExpression[27,61]
          body: BlockStatement[30,61]
            body: ExpressionStatement[40,55]
              expression: NewExpression[40,55]
                callee: MemberExpression[44,53]
                  object: Super[44,49]
                  property: Identifier[50,53] name="bar"
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  foo() {
    new super.bar();
  }
}
```

## prints {"mode":"minify"}: code

```
class A extends B{foo(){new super.bar}}
```

## prints {"mode":"copy"}: code

```
class A extends B {
    foo() {
        new super.bar()
    }
}

```
