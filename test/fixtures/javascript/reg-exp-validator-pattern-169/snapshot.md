## tokenizes: tokens

```
error[1,14]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/\\p{Script=}/u"
```

## parses: errors

```
warning[1,14]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /\p{Script=}/: Invalid property name (1:1)
```
