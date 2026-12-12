## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] name[16,19] ([19,20] )[20,21] {[22,23] }[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: MethodDefinition[9,24] static kind="method"
        key: Identifier[16,19] name="foo"
        value: FunctionExpression[19,24]
          body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
class A {
  static foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {static foo() {}}
```
