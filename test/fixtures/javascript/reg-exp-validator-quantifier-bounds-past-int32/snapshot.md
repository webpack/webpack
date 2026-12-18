## tokenizes: tokens

```
regexp[0,27|1,26]=/x{2147483647,2147483648}x/ ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: Literal[0,27] raw="/x{2147483647,2147483648}x/"
```

## prints {"mode":"beautify"}: code

```
/x{2147483647,2147483648}x/;
```

## prints {"mode":"copy"}: code

```
/x{2147483647,2147483648}x/;

```
