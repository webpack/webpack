## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] ,[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: RestElement[1,5]
          argument: Identifier[4,5] name="a"
      right: Identifier[10,11] name="b"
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
