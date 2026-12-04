## tokenizes: tokens

```
([0,1] {[1,2] ...[3,6] name[6,7] ,[7,8] name[9,10] }[11,12] =[13,14] name[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[1,16] operator="="
      left: ObjectPattern[1,12]
        properties[0]: RestElement[3,7]
          argument: Identifier[6,7] name="a"
        properties[1]: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="b"
          value: Identifier[9,10] name="b"
      right: Identifier[15,16] name="c"
```

## parses: errors

```
warning[7,8]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:7)
```
