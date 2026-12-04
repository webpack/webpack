## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] )[3,4] =[5,6] name[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator="="
      left: ObjectPattern[1,3]
      right: Identifier[7,8] name="x"
```

## parses: errors

```
warning[0,1]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:0)
```
