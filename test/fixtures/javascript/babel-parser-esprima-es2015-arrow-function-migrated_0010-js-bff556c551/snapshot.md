## tokenizes: tokens

```
name[0,9] =>[10,12] num[13,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,15]
    expression: ArrowFunctionExpression[0,15] expression
      params: Identifier[0,9] name="arguments"
      body: Literal[13,15] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (1:0)
```
