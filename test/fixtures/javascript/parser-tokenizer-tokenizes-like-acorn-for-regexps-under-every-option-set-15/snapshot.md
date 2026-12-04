## tokenizes: tokens

```
regexp[0,8|1,7]=/(?i:a)/ end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,8] raw="/(?i:a)/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?i:a)/;
```
