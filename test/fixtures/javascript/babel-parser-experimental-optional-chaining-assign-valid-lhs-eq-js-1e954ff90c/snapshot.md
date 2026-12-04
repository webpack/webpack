## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] .[4,5] name[5,6] =[7,8] name[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: ChainExpression[0,6]
        expression: MemberExpression[0,6]
          object: MemberExpression[0,4] optional
            object: Identifier[0,1] name="a"
            property: Identifier[3,4] name="b"
          property: Identifier[5,6] name="c"
      right: Identifier[9,10] name="d"
```

## parses: errors

```
warning[0,1]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:0)
```
