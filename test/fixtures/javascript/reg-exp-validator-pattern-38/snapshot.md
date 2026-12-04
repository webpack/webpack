## tokenizes: tokens

```
regexp[0,35|1,33|34,35]=/(?:(?<x>a)|(?:b(?<x>c)))|(?<x>d)/u ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: Literal[0,35] raw="/(?:(?<x>a)|(?:b(?<x>c)))|(?<x>d)/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?:(?<x>a)|(?:b(?<x>c)))|(?<x>d)/u;
```
