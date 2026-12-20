## tokenizes: tokens

```
num[0,3]=11 end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] value=11 raw="1_1"
```

## prints {"mode":"beautify"}: code

```
11;
```

## prints {"mode":"copy"}: code

```
1_1
```
