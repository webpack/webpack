## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,22] name[23,29] ([29,30] )[30,31] {[32,33] name[34,39] num[40,41] }[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ClassDeclaration[0,45]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,45]
      body: MethodDefinition[10,43] static kind="method"
        key: Identifier[23,29] name="method"
        value: FunctionExpression[29,43] async
          body: BlockStatement[32,43]
            body: ExpressionStatement[34,41]
              expression: AwaitExpression[34,41]
                argument: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class A {
  static async method() {
    await 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static async method(){await 1}}
```

## prints {"mode":"copy"}: code

```
class A { static async method() { await 1 } }
```
