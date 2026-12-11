## tokenizes: tokens

```
regexp[0,14|1,13]=/(?<n>x)\k<n>/ end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: Literal[0,14] raw="/(?<n>x)\\k<n>/"
```

## prints {"mode":"beautify"}: code

```
/(?<n>x)\k<n>/;
```

## prints {"mode":"copy"}: code

```
/(?<n>x)\k<n>/
```
