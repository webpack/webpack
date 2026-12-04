## tokenizes: tokens

```
([0,1] ([1,2] name[2,7] )[7,8] )[8,9] =>[10,12] name[13,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ArrowFunctionExpression[0,18] expression
      params: Identifier[2,7] name="value"
      body: Identifier[13,18] name="value"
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
