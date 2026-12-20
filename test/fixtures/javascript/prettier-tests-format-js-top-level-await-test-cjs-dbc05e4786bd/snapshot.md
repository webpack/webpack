## tokenizes: tokens

```
name[0,5] ([5,6] num[6,7] )[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AwaitExpression[0,8]
      argument: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
await 1;
```

## parses {"entry":"parseProgram","options":{"sourceType":"commonjs"}}: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: CallExpression[0,8]
      callee: Identifier[0,5] name="await"
      arguments: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"copy"}: code

```
await(1);

```
