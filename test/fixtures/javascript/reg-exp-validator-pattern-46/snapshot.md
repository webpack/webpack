## tokenizes: tokens

```
error[1,5]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] raw="/\\k/u"
```

## parses: errors

```
warning[1,5]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\k/: Invalid named reference (1:1)
```
