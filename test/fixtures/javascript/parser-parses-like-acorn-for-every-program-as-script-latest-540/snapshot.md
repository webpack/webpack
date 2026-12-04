## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,11] ([11,12] name[12,13] )[13,14] {[15,16] }[16,17] }[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,19]
        properties: Property[6,17] kind="get"
          key: Identifier[10,11] name="a"
          value: FunctionExpression[11,17]
            params: Identifier[12,13] name="b"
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
