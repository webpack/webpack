## tokenizes: tokens

```
regexp[0,8|1,7]=/[\d-z]/ ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/[\\d-z]/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\d-z]/;
```
