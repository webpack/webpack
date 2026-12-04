## tokenizes: tokens

```
regexp[0,6|1,5]=/\z\Z/ ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/\\z\\Z/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\z\Z/;
```
