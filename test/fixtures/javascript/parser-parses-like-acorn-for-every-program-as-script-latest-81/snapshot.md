## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[5,7] [[7,8] name[8,9] ][9,10] =[11,12] num[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: AssignmentExpression[4,14] operator="="
        left: ChainExpression[4,10]
          expression: MemberExpression[4,10] computed optional
            object: Identifier[4,5] name="a"
            property: Identifier[8,9] name="b"
        right: Literal[13,14] value=1 raw="1"
```

## parses: errors

```
warning[4,5]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:4)
```
