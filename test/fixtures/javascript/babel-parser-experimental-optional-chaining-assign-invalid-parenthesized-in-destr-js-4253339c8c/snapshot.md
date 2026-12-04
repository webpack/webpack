## tokenizes: tokens

```
[[0,1] ([1,2] name[2,3] ?.[3,5] name[5,6] )[6,7] ][7,8] =[9,10] name[11,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: ArrayPattern[0,8]
        elements: ChainExpression[2,6]
          expression: MemberExpression[2,6] optional
            object: Identifier[2,3] name="a"
            property: Identifier[5,6] name="b"
      right: Identifier[11,12] name="c"
```

## parses: errors

```
warning[1,2]:invalid-lhs warning[2,3]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:1)
```
