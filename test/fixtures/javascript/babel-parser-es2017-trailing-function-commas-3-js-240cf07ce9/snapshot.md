## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,15] ([15,16] name[16,17] ,[17,18] )[18,19] {[20,21] }[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,25]
      body: MethodDefinition[12,23] kind="method"
        key: Identifier[12,15] name="bar"
        value: FunctionExpression[15,23]
          params: Identifier[16,17] name="a"
          body: BlockStatement[20,23]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  bar(a) {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{bar(a){}}
```

## prints {"mode":"copy"}: code

```
class Foo { bar(a,) { } }
```
