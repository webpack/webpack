## tokenizes: tokens

```
([0,1] {[1,2] name[3,8] ([8,9] )[9,10] {[11,12] }[12,13] }[14,15] )[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ObjectExpression[1,15]
      properties: Property[3,13] method kind="init"
        key: Identifier[3,8] name="yield"
        value: FunctionExpression[8,13]
          body: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
({ yield() {} });
```

## prints {"mode":"minify"}: code

```
({yield(){}});
```

## prints {"mode":"copy"}: code

```
({ yield() {} })

```
