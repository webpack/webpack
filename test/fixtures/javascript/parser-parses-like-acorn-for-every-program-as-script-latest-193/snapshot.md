## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,24]
      body[0]: PropertyDefinition[10,15]
        key: Identifier[10,15] name="async"
      body[1]: MethodDefinition[16,22] kind="method"
        key: Identifier[16,17] name="m"
        value: FunctionExpression[17,22]
          body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
class A {
  async;
  m() {}
}
```

## prints {"mode":"minify"}: code

```
class A{async;m(){}}
```

## prints {"mode":"copy"}: code

```
class A { async
m() {} }
```
