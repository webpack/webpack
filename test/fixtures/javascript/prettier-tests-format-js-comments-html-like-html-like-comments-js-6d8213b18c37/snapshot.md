## tokenizes: tokens

```
name[0,5] ([5,6] comment[7,19|11,19|7,11]<!-- string[20,33|21,32]="hello world" )[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="script"
  body: ExpressionStatement[0,35]
    expression: CallExpression[0,35]
      callee: Identifier[0,5] name="alert"
      arguments: Literal[20,33] value="hello world" raw="'hello world'"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```
