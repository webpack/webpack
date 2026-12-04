## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] name[12,17] )[17,18] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: FunctionDeclaration[0,20] generator
    id: Identifier[10,11] name="g"
    params: Identifier[12,17] name="yield"
    body: BlockStatement[18,20]
```

## parses: errors

```
warning[12,17]:yield-binding-identifier warning[12,17]:unexpected-reserved-word warning[12,17]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:12)
```
