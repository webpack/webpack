## tokenizes: tokens

```
regexp[0,27|1,25|26,27]=/(?:(?<x>a)|(?<x>b))\k<x>/u ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: Literal[0,27] raw="/(?:(?<x>a)|(?<x>b))\\k<x>/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?:(?<x>a)|(?<x>b))\k<x>/u;
```
