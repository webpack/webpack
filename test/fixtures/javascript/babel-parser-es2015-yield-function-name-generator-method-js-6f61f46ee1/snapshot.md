## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] *[12,13] name[13,18] ([18,19] )[19,20] {[21,22] }[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: MethodDefinition[12,23] kind="method"
        key: Identifier[13,18] name="yield"
        value: FunctionExpression[18,23] generator
          body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
class A {
  * yield() {}
}
```

## prints {"mode":"minify"}: code

```
class A{*yield(){}}
```

## prints {"mode":"copy"}: code

```
class A {
  *yield() {}
}
```
