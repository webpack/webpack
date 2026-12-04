## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] name[12,13] ,[13,14] name[15,16] ,[16,17] name[18,19] ,[19,20] ...[21,24] name[24,29] )[29,30] {[30,31] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,32] generator
    id: Identifier[10,11] name="g"
    params[0]: Identifier[12,13] name="a"
    params[1]: Identifier[15,16] name="b"
    params[2]: Identifier[18,19] name="c"
    params[3]: RestElement[21,29]
      argument: Identifier[24,29] name="yield"
    body: BlockStatement[30,32]
```

## parses: errors

```
warning[24,29]:yield-binding-identifier warning[24,29]:unexpected-reserved-word warning[24,29]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:24)
```
