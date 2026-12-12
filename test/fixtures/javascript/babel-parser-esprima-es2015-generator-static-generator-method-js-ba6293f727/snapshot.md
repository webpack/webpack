## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,18] *[19,20] name[20,23] ([23,24] )[24,25] {[26,27] }[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,30]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,30]
      body: MethodDefinition[12,28] static kind="method"
        key: Identifier[20,23] name="foo"
        value: FunctionExpression[23,28] generator
          body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static * foo() {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{static*foo(){}}
```

## prints {"mode":"copy"}: code

```
class Foo { static *foo() {} }

```
