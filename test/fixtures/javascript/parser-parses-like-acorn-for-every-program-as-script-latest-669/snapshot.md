## tokenizes: tokens

```
([0,1] [[1,2] ([2,3] name[3,4] )[4,5] ][5,6] )[6,7] =>[8,10] num[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,12] expression
      params: ArrayPattern[1,6]
        elements: Identifier[3,4] name="a"
      body: Literal[11,12] value=1 raw="1"
```

## parses: errors

```
warning[2,3]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:2)
```
