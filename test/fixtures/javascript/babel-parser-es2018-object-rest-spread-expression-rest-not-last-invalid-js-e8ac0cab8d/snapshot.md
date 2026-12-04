## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] name[5,9] ,[9,10] name[11,12] }[12,13] =[14,15] {[16,17] }[17,18] )[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[1,18] operator="="
      left: ObjectPattern[1,13]
        properties[0]: RestElement[2,9]
          argument: Identifier[5,9] name="rest"
        properties[1]: Property[11,12] shorthand kind="init"
          key: Identifier[11,12] name="b"
          value: Identifier[11,12] name="b"
      right: ObjectExpression[16,18]
```

## parses: errors

```
warning[9,10]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:9)
```
