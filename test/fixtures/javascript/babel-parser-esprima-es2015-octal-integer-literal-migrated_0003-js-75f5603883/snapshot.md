## tokenizes: tokens

```
num[0,3]=2 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] value=2 raw="0o2"
```

## prints {"mode":"beautify"}: code

```
2;
```

## prints {"mode":"copy"}: code

```
0o2

```
