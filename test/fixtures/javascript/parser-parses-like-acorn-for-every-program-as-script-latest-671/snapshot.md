## tokenizes: tokens

```
++/--[0,2] name[2,3] ?.[3,5] name[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: UpdateExpression[0,6] prefix operator="++"
      argument: ChainExpression[2,6]
        expression: MemberExpression[2,6] optional
          object: Identifier[2,3] name="a"
          property: Identifier[5,6] name="b"
```

## parses: errors

```
warning[2,3]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:2)
```
