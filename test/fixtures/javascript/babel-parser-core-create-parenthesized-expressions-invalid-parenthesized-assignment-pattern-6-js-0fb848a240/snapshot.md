## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ][3,4] )[4,5] =[6,7] [[8,9] ][9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,10] operator="="
      left: ArrayPattern[1,4]
        elements: Identifier[2,3] name="a"
      right: ArrayExpression[8,10]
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
