## tokenizes: tokens

```
error[1,18]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: Literal[0,18] raw="/\\p{Basic_Emoji}/u"
```

## parses: errors

```
warning[1,18]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\p{Basic_Emoji}/: Invalid property name (1:1)
```
