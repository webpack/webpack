## tokenizes: tokens

```
error[1,29]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: Literal[0,29] raw="/(?:(?<x>a)|b)(?:(?<x>c)|d)/u"
```

## parses: errors

```
warning[1,29]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?:(?<x>a)|b)(?:(?<x>c)|d)/: Duplicate capture group name (1:1)
```
