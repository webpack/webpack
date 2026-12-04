## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] {[11,12] name[12,17] }[17,18] )[18,19] {[20,21] }[21,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: FunctionExpression[1,22] generator
      params: ObjectPattern[11,18]
        properties: Property[12,17] shorthand kind="init"
          key: Identifier[12,17] name="yield"
          value: Identifier[12,17] name="yield"
      body: BlockStatement[20,22]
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
