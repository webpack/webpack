## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] ,[4,5] ...[5,8] name[8,9] )[9,10] =>[11,13] num[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15] expression
      params[0]: Identifier[2,3] name="a"
      params[1]: RestElement[5,9]
        argument: Identifier[8,9] name="b"
      body: Literal[14,15] value=0 raw="0"
```

## parses: errors

```
warning[1,2]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:1)
```
