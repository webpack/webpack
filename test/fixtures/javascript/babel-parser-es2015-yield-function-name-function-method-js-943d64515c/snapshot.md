## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,17] ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,24]
      body: MethodDefinition[12,22] kind="method"
        key: Identifier[12,17] name="yield"
        value: FunctionExpression[17,22]
          body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
class A {
  yield() {}
}
```

## prints {"mode":"minify"}: code

```
class A{yield(){}}
```
