## tokenizes: tokens

```
num[5,7] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[5,7]
    expression: Literal[5,7] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```

    42


```
