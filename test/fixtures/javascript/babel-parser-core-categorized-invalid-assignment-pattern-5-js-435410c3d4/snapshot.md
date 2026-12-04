## tokenizes: tokens

```
[[0,1] ([1,2] [[2,3] name[3,4] ][4,5] )[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: ArrayPattern[2,5]
          elements: Identifier[3,4] name="x"
      right: Identifier[10,11] name="t"
```

## parses: errors

```
warning[1,2]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:1)
```
