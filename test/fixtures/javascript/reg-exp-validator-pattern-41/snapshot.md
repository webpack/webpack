## tokenizes: tokens

```
error[1,14]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/(?<n>a)\\k<m>/"
```

## parses: errors

```
warning[1,14]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?<n>a)\k<m>/: Invalid named capture referenced (1:1)
```
