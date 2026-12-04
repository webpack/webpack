## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] ([21,22] name[22,32]="await" )[32,33] =>[34,36] num[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,40]
      body: ExpressionStatement[21,38]
        expression: ArrowFunctionExpression[21,38] expression
          params: Identifier[22,32] name="await"
          body: Literal[37,38] value=1 raw="1"
```

## parses: errors

```
warning[22,32]:await-binding-identifier warning[22,32]:unexpected-reserved-word warning[22,32]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:22)
```
