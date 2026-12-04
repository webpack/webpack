## tokenizes: tokens

```
error[1,15]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: Literal[0,15] raw="/(?<n>a)\\k<m>/u"
```

## parses: errors

```
warning[1,15]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?<n>a)\k<m>/: Invalid named capture referenced (1:1)
```
