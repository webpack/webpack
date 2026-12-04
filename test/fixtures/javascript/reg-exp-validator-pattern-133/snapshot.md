## tokenizes: tokens

```
regexp[0,7|1,6]=/[\c1]/ ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,7] raw="/[\\c1]/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\c1]/;
```
