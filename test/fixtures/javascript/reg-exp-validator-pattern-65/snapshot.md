## tokenizes: tokens

```
error[1,3]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,3] raw="/(/"
```

## parses: errors

```
warning[1,3]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /(/: Unterminated group (1:1)
```
