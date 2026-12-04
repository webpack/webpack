## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,11] ([11,12] name[12,13] ,[13,14] name[15,16] )[16,17] {[18,19] }[19,20] }[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ObjectExpression[1,22]
      properties: Property[3,20] kind="set"
        key: Identifier[7,11] name="prop"
        value: FunctionExpression[11,20]
          params[0]: Identifier[12,13] name="x"
          params[1]: Identifier[15,16] name="y"
          body: BlockStatement[18,20]
```

## parses: errors

```
warning[11,12]:bad-setter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: setter should have exactly one param (1:11)
```
