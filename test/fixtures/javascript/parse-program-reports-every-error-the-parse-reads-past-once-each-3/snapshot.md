## tokenizes: tokens

```
error[1,15]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,15] raw="/(?<a>)(?<a>)(/"
```

## parses: errors

```
warning[1,15]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /(?<a>)(?<a>)(/: Duplicate capture group name (1:1)
```
