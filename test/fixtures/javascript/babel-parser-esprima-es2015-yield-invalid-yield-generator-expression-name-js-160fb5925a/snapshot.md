## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] name[10,15] ([15,16] )[16,17] {[17,18] }[18,19] )[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: FunctionExpression[1,19] generator
      id: Identifier[10,15] name="yield"
      body: BlockStatement[17,19]
```

## parses: errors

```
warning[10,15]:yield-binding-identifier warning[10,15]:unexpected-reserved-word warning[10,15]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'yield' as identifier inside a generator (1:10)
```
