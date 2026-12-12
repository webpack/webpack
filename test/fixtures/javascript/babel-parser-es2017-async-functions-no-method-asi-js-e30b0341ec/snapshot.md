## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,17] name[20,21] ([21,22] )[22,23] {[23,24] }[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ClassDeclaration[0,27]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,27]
      body[0]: PropertyDefinition[12,17]
        key: Identifier[12,17] name="async"
      body[1]: MethodDefinition[20,25] kind="method"
        key: Identifier[20,21] name="a"
        value: FunctionExpression[21,25]
          body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
class A {
  async;
  a() {}
}
```

## prints {"mode":"minify"}: code

```
class A{async;a(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  async
  a(){}
}
```
