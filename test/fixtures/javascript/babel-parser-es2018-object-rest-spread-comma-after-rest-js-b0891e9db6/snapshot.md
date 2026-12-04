## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] name[5,6] ,[6,7] }[7,8] =[9,10] {[11,12] }[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[1,13] operator="="
      left: ObjectPattern[1,8]
        properties: RestElement[2,6]
          argument: Identifier[5,6] name="a"
      right: ObjectExpression[11,13]
```

## parses: errors

```
warning[6,7]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:6)
```
