## tokenizes: tokens

```
regexp[0,9|1,8]=/[\s-\d]/ ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/[\\s-\\d]/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\s-\d]/;
```
