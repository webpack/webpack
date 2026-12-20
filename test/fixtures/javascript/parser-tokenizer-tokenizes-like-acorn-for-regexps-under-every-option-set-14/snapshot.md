## tokenizes: tokens

```
regexp[0,7|1,6]=/\k<n>/ end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,7] raw="/\\k<n>/"
```

## prints {"mode":"beautify"}: code

```
/\k<n>/;
```

## prints {"mode":"copy"}: code

```
/\k<n>/
```
