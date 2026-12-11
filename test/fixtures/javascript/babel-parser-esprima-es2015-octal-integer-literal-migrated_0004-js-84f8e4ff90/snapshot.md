## tokenizes: tokens

```
num[0,4]=10 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=10 raw="0o12"
```

## prints {"mode":"beautify"}: code

```
10;
```

## prints {"mode":"copy"}: code

```
0o12

```
