## tokenizes: tokens

```
error[1,29]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: Literal[0,29] raw="/[\\ud83d\\ude00-\\ud83d\\ude4f]/"
```

## parses: errors

```
warning[1,29]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /[\ud83d\ude00-\ud83d\ude4f]/: Range out of order in character class (1:1)
```
