## tokenizes: tokens

```
[[0,1] ([1,2] name[2,3] =[4,5] num[6,7] )[7,8] ][8,9] =[10,11] name[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,9]
        elements: AssignmentPattern[2,7]
          left: Identifier[2,3] name="a"
          right: Literal[6,7] value=1 raw="1"
      right: Identifier[12,13] name="b"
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
