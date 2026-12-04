## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] =[5,6] num[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: ChainExpression[0,4]
        expression: MemberExpression[0,4] optional
          object: Identifier[0,1] name="a"
          property: Identifier[3,4] name="b"
      right: Literal[7,8] value=1 raw="1"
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
