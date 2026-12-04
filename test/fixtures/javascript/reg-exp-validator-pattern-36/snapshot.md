## tokenizes: tokens

```
regexp[0,34|1,32|33,34]=/(?:(?:(?<x>a)|b)|(?:(?<x>c)|d))/u ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: Literal[0,34] raw="/(?:(?:(?<x>a)|b)|(?:(?<x>c)|d))/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?:(?:(?<x>a)|b)|(?:(?<x>c)|d))/u;
```
