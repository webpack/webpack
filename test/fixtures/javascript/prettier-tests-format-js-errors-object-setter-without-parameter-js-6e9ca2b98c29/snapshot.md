## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] )[9,10] {[10,11] }[11,12] }[13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ObjectExpression[1,14]
      properties: Property[3,12] kind="set"
        key: Identifier[7,8] name="x"
        value: FunctionExpression[8,12]
          body: BlockStatement[10,12]
```

## parses: errors

```
warning[8,9]:bad-setter-arity
```

## prints {"mode":"beautify"}: code

```
throws: setter should have exactly one param (1:8)
```
