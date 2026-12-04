## tokenizes: tokens

```
error[1,21]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: Literal[0,21] raw="/[^[\\p{RGI_Emoji}]]/v"
```

## parses: errors

```
warning[1,21]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /[^[\p{RGI_Emoji}]]/: Negated character class may contain strings (1:1)
```
