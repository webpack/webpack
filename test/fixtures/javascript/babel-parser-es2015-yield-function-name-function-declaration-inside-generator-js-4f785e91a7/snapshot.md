## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] function[19,27] name[28,33] ([33,34] )[34,35] {[36,37] }[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40] generator
    id: Identifier[10,12] name="fn"
    body: BlockStatement[15,40]
      body: FunctionDeclaration[19,38]
        id: Identifier[28,33] name="yield"
        body: BlockStatement[36,38]
```

## parses: errors

```
warning[28,33]:yield-binding-identifier warning[28,33]:unexpected-reserved-word warning[28,33]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (2:11)
```
