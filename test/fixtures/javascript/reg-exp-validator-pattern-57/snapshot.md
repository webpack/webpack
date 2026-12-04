## tokenizes: tokens

```
regexp[0,14|1,13]=/(?<$>a)\k<$>/ ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/(?<$>a)\\k<$>/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?<$>a)\k<$>/;
```
