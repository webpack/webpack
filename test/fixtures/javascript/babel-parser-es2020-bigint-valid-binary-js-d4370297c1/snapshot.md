## tokenizes: tokens

```
num[0,12]=349n end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,12] value=349n raw="0b101011101n"
```

## prints {"mode":"beautify"}: code

```
0b101011101n;
```

## prints {"mode":"minify"}: code

```
349n;
```

## prints {"mode":"copy"}: code

```
0b101011101n

```
