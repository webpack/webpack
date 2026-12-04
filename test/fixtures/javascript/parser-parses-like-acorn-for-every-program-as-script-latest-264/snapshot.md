## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] function[21,29] name[30,35] ([35,36] )[36,37] {[38,39] }[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,42]
      body: FunctionDeclaration[21,40]
        id: Identifier[30,35] name="await"
        body: BlockStatement[38,40]
```

## parses: errors

```
warning[30,35]:await-binding-identifier warning[30,35]:unexpected-reserved-word warning[30,35]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:30)
```
