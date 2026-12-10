## tokenizes: tokens

```
error[1,5]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] raw="/a{/u"
```

## parses: errors

```
warning[1,5]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /a{/: Incomplete quantifier (1:1)
```
