## tokenizes: tokens

```
error[1,6]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/[)]/v"
```

## parses: errors

```
warning[1,6]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /[)]/: Invalid character in character class (1:1)
```
