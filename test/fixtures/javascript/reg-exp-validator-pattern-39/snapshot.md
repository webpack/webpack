## tokenizes: tokens

```
regexp[0,42|1,40|41,42]=/(?:(?:(?:(?<x>a))))|(?:(?:(?:(?<x>b))))/u ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: Literal[0,42] raw="/(?:(?:(?:(?<x>a))))|(?:(?:(?:(?<x>b))))/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?:(?:(?:(?<x>a))))|(?:(?:(?:(?<x>b))))/u;
```
