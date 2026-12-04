## tokenizes: tokens

```
error[1,41]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: Literal[0,41] raw="/(?:(?:(?:(?<x>a))))(?:(?:(?:(?<x>b))))/u"
```

## parses: errors

```
warning[1,41]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?:(?:(?:(?<x>a))))(?:(?:(?:(?<x>b))))/: Duplicate capture group name (1:1)
```
