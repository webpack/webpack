## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] name[4,7] ([7,8] )[8,9] {[10,11] }[11,12] }[13,14] )[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ObjectExpression[1,14]
      properties: Property[3,12] method kind="init"
        key: Identifier[4,7] name="foo"
        value: FunctionExpression[7,12] generator
          body: BlockStatement[10,12]
```

## prints {"mode":"beautify"}: code

```
({ * foo() {} });
```

## prints {"mode":"minify"}: code

```
({*foo(){}});
```

## prints {"mode":"copy"}: code

```
({ *foo() {} })

```
