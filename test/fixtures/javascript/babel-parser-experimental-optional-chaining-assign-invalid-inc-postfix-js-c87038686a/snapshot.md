## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] ++/--[4,6] ;[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: UpdateExpression[0,6] operator="++"
      argument: ChainExpression[0,4]
        expression: MemberExpression[0,4] optional
          object: Identifier[0,1] name="a"
          property: Identifier[3,4] name="b"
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
