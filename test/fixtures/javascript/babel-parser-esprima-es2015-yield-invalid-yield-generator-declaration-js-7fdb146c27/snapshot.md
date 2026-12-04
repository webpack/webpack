## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] function[16,24] *[25,26] name[26,31] ([31,32] )[32,33] {[33,34] }[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,37] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,37]
      body: FunctionDeclaration[16,35] generator
        id: Identifier[26,31] name="yield"
        body: BlockStatement[33,35]
```

## parses: errors

```
warning[26,31]:yield-binding-identifier warning[26,31]:unexpected-reserved-word warning[26,31]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:26)
```
