## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,10] ([10,11] name[11,16] )[16,17] {[18,19] }[19,20] }[21,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ObjectExpression[1,22]
      properties: Property[3,20] method kind="init"
        key: Identifier[4,10] name="method"
        value: FunctionExpression[10,20] generator
          params: Identifier[11,16] name="yield"
          body: BlockStatement[18,20]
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
