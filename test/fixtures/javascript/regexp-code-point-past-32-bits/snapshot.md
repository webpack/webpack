## tokenizes: tokens

```
error[1,16]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[0,16] raw="/\\u{100000041}/u"
```

## parses: errors

```
warning[1,16]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /\u{100000041}/: Invalid unicode escape (1:1)
```
