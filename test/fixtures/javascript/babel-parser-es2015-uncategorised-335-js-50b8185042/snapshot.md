## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] {[12,13] name[13,18] }[18,19] )[19,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: FunctionDeclaration[0,23] generator
    id: Identifier[10,11] name="y"
    params: ObjectPattern[12,19]
      properties: Property[13,18] shorthand kind="init"
        key: Identifier[13,18] name="yield"
        value: Identifier[13,18] name="yield"
    body: BlockStatement[21,23]
```

## parses: errors

```
warning[13,18]:yield-binding-identifier warning[13,18]:unexpected-reserved-word warning[13,18]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:13)
```
