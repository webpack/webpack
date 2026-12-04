## tokenizes: tokens

```
regexp[0,28|1,26|27,28]=/(?:(?<x>a)|(?:(?<x>b)|c))/u ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: Literal[0,28] raw="/(?:(?<x>a)|(?:(?<x>b)|c))/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?:(?<x>a)|(?:(?<x>b)|c))/u;
```
