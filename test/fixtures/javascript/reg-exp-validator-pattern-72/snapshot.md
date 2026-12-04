## tokenizes: tokens

```
error[1,11]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,11] raw="/(?i-i:a)/v"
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
throws: Invalid regular expression: /(?i-i:a)/: Duplicate regular expression modifiers (1:1)
```
