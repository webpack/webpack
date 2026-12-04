## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] ,[5,6] name[7,8] ][8,9] =[10,11] name[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,9]
        elements[0]: RestElement[1,5]
          argument: Identifier[4,5] name="a"
        elements[1]: Identifier[7,8] name="b"
      right: Identifier[12,13] name="c"
```

## parses: errors

```
warning[5,6]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:5)
```
