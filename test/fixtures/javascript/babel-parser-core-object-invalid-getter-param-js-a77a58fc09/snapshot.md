## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,11] ([11,12] name[12,13] )[13,14] {[15,16] }[16,17] }[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ObjectExpression[1,19]
      properties: Property[3,17] kind="get"
        key: Identifier[7,11] name="prop"
        value: FunctionExpression[11,17]
          params: Identifier[12,13] name="x"
          body: BlockStatement[15,17]
```

## parses: errors

```
warning[11,12]:bad-getter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: getter should have no params (1:11)
```
