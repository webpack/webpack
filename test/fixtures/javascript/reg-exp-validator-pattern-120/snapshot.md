## tokenizes: tokens

```
regexp[0,28|1,27]=/[abc][^abc][a-z][-a][a-][]/ ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: Literal[0,28] raw="/[abc][^abc][a-z][-a][a-][]/"
```

## prints {"mode":"beautify"}: code

```
/[abc][^abc][a-z][-a][a-][]/;
```
