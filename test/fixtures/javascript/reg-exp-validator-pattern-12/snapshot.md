## tokenizes: tokens

```
error[1,8]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/a{3,2}/"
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
throws: Invalid regular expression: /a{3,2}/: numbers out of order in {} quantifier (1:1)
```
