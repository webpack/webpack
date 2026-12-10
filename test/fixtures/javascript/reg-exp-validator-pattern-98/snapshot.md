## tokenizes: tokens

```
error[1,13]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: Literal[0,13] raw="/\\u{110000}/u"
```

## parses: errors

```
warning[1,13]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /\u{110000}/: Invalid unicode escape (1:1)
```
