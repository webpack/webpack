## tokenizes: tokens

```
error[1,8]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/a{,5}/u"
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
throws: Invalid regular expression: /a{,5}/: Incomplete quantifier (1:1)
```
