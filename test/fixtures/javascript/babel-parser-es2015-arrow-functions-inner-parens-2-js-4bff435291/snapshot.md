## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] ([4,5] name[5,6] )[6,7] )[7,8] =>[9,11] num[12,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] expression
      params[0]: Identifier[1,2] name="a"
      params[1]: Identifier[5,6] name="b"
      body: Literal[12,14] value=42 raw="42"
```

## parses: errors

```
warning[4,5]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:4)
```
