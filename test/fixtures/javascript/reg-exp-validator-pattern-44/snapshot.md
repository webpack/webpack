## tokenizes: tokens

```
error[1,8]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/\\k<n>/u"
```

## parses: errors

```
warning[1,8]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\k<n>/: Invalid named capture referenced (1:1)
```
