## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] name[9,10] )[10,11] {[11,12] }[12,13] }[14,15] )[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ObjectExpression[1,15]
      properties: Property[3,13] kind="get"
        key: Identifier[7,8] name="x"
        value: FunctionExpression[8,13]
          params: Identifier[9,10] name="a"
          body: BlockStatement[11,13]
```

## parses: errors

```
warning[8,9]:bad-getter-arity
```

## prints {"mode":"beautify"}: code

```
throws: getter should have no params (1:8)
```
