## tokenizes: tokens

```
name[0,1] =>[2,4] ([5,6] {[6,7] name[8,16] :[16,17] num[18,20] }[21,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ArrowFunctionExpression[0,23] expression
      params: Identifier[0,1] name="e"
      body: ObjectExpression[6,22]
        properties: Property[8,20] kind="init"
          key: Identifier[8,16] name="property"
          value: Literal[18,20] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
(e) => ({ property: 42 });
```

## prints {"mode":"minify"}: code

```
e=>({property:42});
```

## prints {"mode":"copy"}: code

```
e => ({ property: 42 })

```
