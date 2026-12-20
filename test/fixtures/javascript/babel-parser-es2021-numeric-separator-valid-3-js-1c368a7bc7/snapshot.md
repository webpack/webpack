## tokenizes: tokens

```
num[0,9]=11.01 end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,9] value=11.01 raw="1.1_0_1E1"
```

## prints {"mode":"beautify"}: code

```
11.01;
```

## prints {"mode":"copy"}: code

```
1.1_0_1E1
```
