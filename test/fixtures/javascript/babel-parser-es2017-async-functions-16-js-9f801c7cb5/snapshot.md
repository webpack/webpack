## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,17] name[18,21] ([21,22] name[22,29] )[29,30] {[31,32] name[33,38] name[39,46] }[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ClassDeclaration[0,50]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,50]
      body: MethodDefinition[12,48] kind="method"
        key: Identifier[18,21] name="bar"
        value: FunctionExpression[21,48] async
          params: Identifier[22,29] name="promise"
          body: BlockStatement[31,48]
            body: ExpressionStatement[33,46]
              expression: AwaitExpression[33,46]
                argument: Identifier[39,46] name="promise"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  async bar(promise) {
    await promise;
  }
}
```

## prints {"mode":"minify"}: code

```
class Foo{async bar(promise){await promise}}
```

## prints {"mode":"copy"}: code

```
class Foo { async bar(promise) { await promise } }
```
