## tokenizes: tokens

```
error[1,10]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/[a&&&b]/v"
```

## parses: errors

```
warning[1,10]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /[a&&&b]/: Invalid character in character class (1:1)
```
