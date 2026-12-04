## tokenizes: tokens

```
error[1,8]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/[z-a]/u"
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
throws: Invalid regular expression: /[z-a]/: Range out of order in character class (1:1)
```
