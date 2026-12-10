## tokenizes: tokens

```
error[1,24]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: Literal[0,24] raw="/[[a-z]&&[aeiou]--[a]]/v"
```

## parses: errors

```
warning[1,24]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /[[a-z]&&[aeiou]--[a]]/: Unterminated character class (1:1)
```
