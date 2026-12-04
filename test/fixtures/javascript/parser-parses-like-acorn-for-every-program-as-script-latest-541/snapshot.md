## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,11] ([11,12] )[12,13] {[14,15] }[15,16] }[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,18]
        properties: Property[6,16] kind="set"
          key: Identifier[10,11] name="a"
          value: FunctionExpression[11,16]
            body: BlockStatement[14,16]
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
