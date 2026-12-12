## tokenizes: tokens

```
num[0,2] end=2
```

## parses: tree

```
Program[0,2] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Literal[0,2] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
42;
```

## prints {"mode":"copy"}: code

```
42
```
