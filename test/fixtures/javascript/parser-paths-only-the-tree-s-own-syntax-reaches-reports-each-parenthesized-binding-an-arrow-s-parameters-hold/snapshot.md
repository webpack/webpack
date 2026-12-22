## tokenizes: tokens

```
([0,1] [[1,2] ([2,3] name[3,4] )[4,5] ,[5,6] ([7,8] name[8,9] )[9,10] ][10,11] )[11,12] =>[13,15] num[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17] expression
      params: ArrayPattern[1,11]
        elements[0]: Identifier[3,4] name="a"
        elements[1]: Identifier[8,9] name="b"
      body: Literal[16,17] value=1 raw="1"
```

## parses: errors

```
warning[2,3]:invalid-parenthesized-assignment
```

## prints {"mode":"beautify"}: code

```
throws: Parenthesized pattern (1:2)
```

## parses {"options":{"preserveParens":true}}: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17] expression
      params: ArrayPattern[1,11]
        elements[0]: ParenthesizedExpression[2,5]
          expression: Identifier[3,4] name="a"
        elements[1]: ParenthesizedExpression[7,10]
          expression: Identifier[8,9] name="b"
      body: Literal[16,17] value=1 raw="1"
```

## parses {"options":{"preserveParens":true}}: errors

```
warning[2,3]:invalid-parenthesized-assignment warning[7,8]:invalid-parenthesized-assignment
```
