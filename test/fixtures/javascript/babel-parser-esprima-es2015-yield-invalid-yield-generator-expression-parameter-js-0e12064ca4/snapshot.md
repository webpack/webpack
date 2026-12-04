## tokenizes: tokens

```
([0,1] function[1,9] *[10,11] ([11,12] name[12,17] )[17,18] {[18,19] }[19,20] )[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: FunctionExpression[1,20] generator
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
