## tokenizes: tokens

```
regexp[0,8|1,7]=/[a-\d]/ ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/[a-\\d]/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[a-\d]/;
```
