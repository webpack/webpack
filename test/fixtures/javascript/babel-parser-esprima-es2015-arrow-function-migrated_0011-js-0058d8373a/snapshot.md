## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] num[7,9]=0 end=10
```

## parses: tree

```
Program[0,10] sourceType="script"
  body: ExpressionStatement[0,9]
    expression: ArrowFunctionExpression[0,9] expression
      params: Identifier[1,2] name="a"
      body: Literal[7,9] value=0 raw="00"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:7)
```
