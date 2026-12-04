## tokenizes: tokens

```
regexp[0,8|1,6|7,8]=/[a-z]/u ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/[a-z]/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[a-z]/u;
```
