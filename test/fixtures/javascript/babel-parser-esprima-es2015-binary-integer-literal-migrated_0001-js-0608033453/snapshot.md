## tokenizes: tokens

```
num[0,3]=1 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] value=1 raw="0b1"
```

## prints {"mode":"beautify"}: code

```
1;
```

## prints {"mode":"copy"}: code

```
0b1

```
