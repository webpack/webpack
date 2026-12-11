## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] [[5,6] name[7,8] ,[8,9] name[10,11] ][12,13] )[13,14] {[14,15] }[15,16] }[17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ObjectExpression[1,18]
      properties: Property[3,16] method kind="init"
        key: Identifier[3,4] name="x"
        value: FunctionExpression[4,16]
          params: ArrayPattern[5,13]
            elements[0]: Identifier[7,8] name="a"
            elements[1]: Identifier[10,11] name="b"
          body: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
({ x([a, b]) {} });
```

## prints {"mode":"minify"}: code

```
({x([a,b]){}});
```

## prints {"mode":"copy"}: code

```
({ x([ a, b ]){} })
```
