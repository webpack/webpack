## tokenizes: tokens

```
name[0,4] =[5,6] name[7,10] ([10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,4] name="enum"
      right: CallExpression[7,12]
        callee: Identifier[7,10] name="foo"
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word warning[0,4]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
