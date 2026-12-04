## tokenizes: tokens

```
([0,1] function[1,9] *[10,11] ([11,12] name[12,13] ,[13,14] ...[15,18] name[18,23] )[23,24] {[24,25] }[25,26] )[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: FunctionExpression[1,26] generator
      params[0]: Identifier[12,13] name="x"
      params[1]: RestElement[15,23]
        argument: Identifier[18,23] name="yield"
      body: BlockStatement[24,26]
```

## parses: errors

```
warning[18,23]:yield-binding-identifier warning[18,23]:unexpected-reserved-word warning[18,23]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:18)
```
