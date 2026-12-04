## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] )[4,5] =>[6,8] num[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ArrowFunctionExpression[0,10] expression
      params: Identifier[2,3] name="a"
      body: Literal[9,10] value=0 raw="0"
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
