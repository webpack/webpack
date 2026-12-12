## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] ...[5,8] [[8,9] name[10,11] ,[11,12] name[13,14] ][15,16] )[16,17] {[17,18] }[18,19] }[20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: ObjectExpression[1,21]
      properties: Property[3,19] method kind="init"
        key: Identifier[3,4] name="x"
        value: FunctionExpression[4,19]
          params: RestElement[5,16]
            argument: ArrayPattern[8,16]
              elements[0]: Identifier[10,11] name="a"
              elements[1]: Identifier[13,14] name="b"
          body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
({ x(...[a, b]) {} });
```

## prints {"mode":"minify"}: code

```
({x(...[a,b]){}});
```

## prints {"mode":"copy"}: code

```
({ x(...[ a, b ]){} })
```
