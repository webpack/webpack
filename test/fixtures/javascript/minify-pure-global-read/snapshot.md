## tokenizes: tokens

```
name[0,5] ;[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Identifier[0,5] name="fetch"
```

## prints {"mode":"minify"}: code

```
fetch;
```
