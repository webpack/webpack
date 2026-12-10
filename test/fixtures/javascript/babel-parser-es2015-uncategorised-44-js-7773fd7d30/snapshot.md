## tokenizes: tokens

```
([0,1] name[1,5] =[6,7] num[8,10] )[10,11] =>[12,14] num[15,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17] expression
      params: AssignmentPattern[1,10]
        left: Identifier[1,5] name="eval"
        right: Literal[8,10] value=10 raw="10"
      body: Literal[15,17] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to eval in strict mode (1:1)
```
