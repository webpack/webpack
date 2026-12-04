## tokenizes: tokens

```
([0,1] name[1,6] function[7,15] name[16,21] ([21,22] )[22,23] {[24,25] }[25,26] )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: FunctionExpression[1,26] async
      id: Identifier[16,21] name="await"
      body: BlockStatement[24,26]
```

## parses: errors

```
warning[16,21]:await-binding-identifier warning[16,21]:unexpected-reserved-word warning[16,21]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:16)
```
