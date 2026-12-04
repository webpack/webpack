## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] ,[5,6] ][6,7] =[8,9] [[10,11] ][11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: ArrayPattern[0,7]
        elements: RestElement[1,5]
          argument: Identifier[4,5] name="a"
      right: ArrayExpression[10,12]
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
