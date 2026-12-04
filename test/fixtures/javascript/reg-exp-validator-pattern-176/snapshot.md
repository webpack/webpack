## tokenizes: tokens

```
error[1,12]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: Literal[0,12] raw="/\\p{Lu=Lu}/u"
```

## parses: errors

```
warning[1,12]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\p{Lu=Lu}/: Invalid property name (1:1)
```
