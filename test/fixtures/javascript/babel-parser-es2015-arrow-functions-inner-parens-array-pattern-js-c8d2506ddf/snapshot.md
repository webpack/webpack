## tokenizes: tokens

```
([0,1] [[1,2] ([2,3] name[3,4] )[4,5] ][5,6] )[6,7] =>[8,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ArrowFunctionExpression[0,13]
      params: ArrayPattern[1,6]
        elements: Identifier[3,4] name="a"
      body: BlockStatement[11,13]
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
