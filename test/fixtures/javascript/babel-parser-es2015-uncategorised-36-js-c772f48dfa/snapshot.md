## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ,[3,4] ,[5,6] name[7,8] ][8,9] )[9,10] =>[11,13] num[14,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,16] expression
      params: ArrayPattern[1,9]
        elements[0]: Identifier[2,3] name="a"
        elements[1]: null
        elements[2]: Identifier[7,8] name="b"
      body: Literal[14,16] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
([a, , b]) => 42;
```

## prints {"mode":"minify"}: code

```
([a,,b])=>42;
```

## prints {"mode":"copy"}: code

```
([a, , b]) => 42
```
