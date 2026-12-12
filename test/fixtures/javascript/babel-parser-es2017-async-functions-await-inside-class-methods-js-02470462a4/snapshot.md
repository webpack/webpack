## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] class[6,11] {[12,13] name[16,21] name[22,23] ([23,24] )[24,25] {[26,27] name[28,33] num[34,36] }[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: ArrowFunctionExpression[0,40] expression
      body: ClassExpression[6,40]
        body: ClassBody[12,40]
          body: MethodDefinition[16,38] kind="method"
            key: Identifier[22,23] name="m"
            value: FunctionExpression[23,38] async
              body: BlockStatement[26,38]
                body: ExpressionStatement[28,36]
                  expression: AwaitExpression[28,36]
                    argument: Literal[34,36] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
() => class {
  async m() {
    await 42;
  }
};
```

## prints {"mode":"minify"}: code

```
()=>class{async m(){await 42}};
```

## prints {"mode":"copy"}: code

```
() => class {
  async m() { await 42 }
}

```
