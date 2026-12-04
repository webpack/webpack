## tokenizes: tokens

```
name[0,5] function[6,14] name[15,18] ([18,19] )[19,20] {[21,22] function[25,33] name[34,39] ([39,40] )[40,41] {[42,43] }[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46] async
    id: Identifier[15,18] name="foo"
    body: BlockStatement[21,46]
      body: FunctionDeclaration[25,44]
        id: Identifier[34,39] name="await"
        body: BlockStatement[42,44]
```

## parses: errors

```
warning[34,39]:await-binding-identifier warning[34,39]:unexpected-reserved-word warning[34,39]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (2:11)
```
