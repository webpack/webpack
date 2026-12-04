## tokenizes: tokens

```
[[0,1] name[1,2] ?.[2,4] name[4,5] ][5,6] =[7,8] name[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: ArrayPattern[0,6]
        elements: ChainExpression[1,5]
          expression: MemberExpression[1,5] optional
            object: Identifier[1,2] name="a"
            property: Identifier[4,5] name="b"
      right: Identifier[9,10] name="c"
```

## parses: errors

```
warning[1,2]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:1)
```
