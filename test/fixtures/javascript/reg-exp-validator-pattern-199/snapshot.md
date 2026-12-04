## tokenizes: tokens

```
error[1,11]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,11] raw="/[a-z--b]/v"
```

## parses: errors

```
warning[1,11]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /[a-z--b]/: Unterminated character class (1:1)
```
