## tokenizes: tokens

```
num[0,6]=9 end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,6] value=9 raw="0o0_11"
```

## prints {"mode":"beautify"}: code

```
9;
```

## prints {"mode":"copy"}: code

```
0o0_11
```
