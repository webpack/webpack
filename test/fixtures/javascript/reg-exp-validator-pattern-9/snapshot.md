## tokenizes: tokens

```
error[1,4]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,4] raw="/^*/"
```

## parses: errors

```
warning[1,4]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /^*/: Nothing to repeat (1:1)
```
