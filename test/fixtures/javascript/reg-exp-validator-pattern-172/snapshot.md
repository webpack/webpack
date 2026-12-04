## tokenizes: tokens

```
error[1,6]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/\\p{/u"
```

## parses: errors

```
warning[1,6]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\p{/: Invalid property name (1:1)
```
