## tokenizes: tokens

```
error[1,17]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: Literal[0,17] raw="/\\p{gc=Unknown}/u"
```

## parses: errors

```
warning[1,17]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /\p{gc=Unknown}/: Invalid property value (1:1)
```
