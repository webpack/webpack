## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,18] *[19,20] [[20,21] name[21,24] ][24,25] ([25,26] )[26,27] {[28,29] }[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,32]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,32]
      body: MethodDefinition[12,30] computed static kind="method"
        key: Identifier[21,24] name="foo"
        value: FunctionExpression[25,30] generator
          body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static * [foo]() {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{static*[foo](){}}
```

## prints {"mode":"copy"}: code

```
class Foo { static *[foo]() {} }

```
