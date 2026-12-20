## tokenizes: tokens

```
num[0,5]=9 end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,5] value=9 raw="0o1_1"
```

## prints {"mode":"beautify"}: code

```
9;
```

## prints {"mode":"copy"}: code

```
0o1_1
```
