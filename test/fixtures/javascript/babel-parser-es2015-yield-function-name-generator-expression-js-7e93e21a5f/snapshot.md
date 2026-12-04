## tokenizes: tokens

```
+/-[0,1] function[1,9] *[9,10] name[11,16] ([16,17] )[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: UnaryExpression[0,21] prefix operator="+"
      argument: FunctionExpression[1,21] generator
        id: Identifier[11,16] name="yield"
        body: BlockStatement[19,21]
```

## parses: errors

```
warning[11,16]:yield-binding-identifier warning[11,16]:unexpected-reserved-word warning[11,16]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:11)
```
