## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,15] ([15,16] )[16,17] {[18,19] }[19,20] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ClassDeclaration[0,22]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,22]
      body: MethodDefinition[12,20] kind="method"
        key: Identifier[12,15] name="foo"
        value: FunctionExpression[15,20]
          body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
class A {
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class A{foo(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  foo() {}
}

```
