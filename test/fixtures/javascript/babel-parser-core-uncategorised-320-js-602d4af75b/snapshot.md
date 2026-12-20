## tokenizes: tokens

```
num[0,4]=123 +/-[4,5] num[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: BinaryExpression[0,6] operator="+"
      left: Literal[0,4] value=123 raw="123."
      right: Literal[5,6] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
123 + 2;
```

## prints {"mode":"minify"}: code

```
123+2;
```

## prints {"mode":"copy"}: code

```
123.+2
```
