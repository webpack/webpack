## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] var[21,24] name[25,30] ;[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,33]
      body: VariableDeclaration[21,31] kind="var"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,30] name="await"
```

## parses: errors

```
warning[25,30]:await-binding-identifier warning[25,30]:unexpected-reserved-word warning[25,30]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:25)
```
