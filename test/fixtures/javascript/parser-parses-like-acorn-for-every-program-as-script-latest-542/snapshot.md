## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,11] ([11,12] ...[12,15] name[15,16] )[16,17] {[18,19] }[19,20] }[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,22]
        properties: Property[6,20] kind="set"
          key: Identifier[10,11] name="a"
          value: FunctionExpression[11,20]
            params: RestElement[12,16]
              argument: Identifier[15,16] name="b"
            body: BlockStatement[18,20]
```

## parses: errors

```
warning[12,15]:bad-setter-rest-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Setter cannot use rest params (1:12)
```
