## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[19,22] name[23,26] ([26,27] )[27,28] {[29,30] }[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,32]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,32]
      body: MethodDefinition[19,31] kind="get"
        key: Identifier[23,26] name="foo"
        value: FunctionExpression[26,31]
          body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
class A extends B {
  get foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A extends B{get foo(){}}
```

## prints {"mode":"copy"}: code

```
class A extends B {get foo() {}}
```
