## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,9] ([9,10] )[10,11] {[12,13] }[13,14] }[15,16] )[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ObjectExpression[1,16]
      properties: Property[3,14] method kind="init"
        key: Identifier[4,9] name="yield"
        value: FunctionExpression[9,14] generator
          body: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
({ * yield() {} });
```

## prints {"mode":"minify"}: code

```
({*yield(){}});
```

## prints {"mode":"copy"}: code

```
({ *yield() {} })

```
