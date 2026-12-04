## tokenizes: tokens

```
error[1,10]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/(?ii:a)/v"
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
throws: Invalid regular expression: /(?ii:a)/: Duplicate regular expression modifiers (1:1)
```
