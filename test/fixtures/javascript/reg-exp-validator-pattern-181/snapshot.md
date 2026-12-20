## tokenizes: tokens

```
error[1,19]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: Literal[0,19] raw="/[^\\p{RGI_Emoji}]/v"
```

## parses: errors

```
warning[1,19]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /[^\p{RGI_Emoji}]/: Negated character class may contain strings (1:1)
```
