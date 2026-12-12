## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,22] ([22,23] )[23,24] {[25,26] }[26,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,29]
      body: MethodDefinition[14,27] kind="method"
        key: Identifier[14,22] name="accessor"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  accessor() {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{accessor(){}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  accessor() {}
}

```
