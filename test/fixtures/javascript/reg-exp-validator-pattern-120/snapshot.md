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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[abc][^abc][a-z][-a][a-][]/;
```
