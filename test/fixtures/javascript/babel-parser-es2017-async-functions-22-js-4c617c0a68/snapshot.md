## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] name[13,18] ([18,19] )[19,20] {[21,22] }[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,10] name="Test"
    body: ClassBody[11,25]
      body: MethodDefinition[13,23] kind="method"
        key: Identifier[13,18] name="async"
        value: FunctionExpression[18,23]
          body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
class Test {
  async() {}
}
```

## prints {"mode":"minify"}: code

```
class Test{async(){}}
```

## prints {"mode":"copy"}: code

```
class Test { async() {} }
```
