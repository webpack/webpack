## tokenizes: tokens

```
regexp[0,8|1,6|7,8]=/[a-z]/g end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,8] raw="/[a-z]/g"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[a-z]/g;
```
