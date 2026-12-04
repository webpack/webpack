## tokenizes: tokens

```
error[1,23]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: Literal[0,23] raw="/(?<x>a)(?:(?<x>b)|c)/u"
```

## parses: errors

```
warning[1,23]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?<x>a)(?:(?<x>b)|c)/: Duplicate capture group name (1:1)
```
