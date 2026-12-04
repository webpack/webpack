## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] )[9,10] {[11,12] }[13,14] }[15,16] )[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ObjectExpression[1,16]
      properties: Property[3,14] kind="set"
        key: Identifier[7,8] name="s"
        value: FunctionExpression[8,14]
          body: BlockStatement[11,14]
```

## parses: errors

```
warning[8,9]:bad-setter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: setter should have exactly one param (1:8)
```
