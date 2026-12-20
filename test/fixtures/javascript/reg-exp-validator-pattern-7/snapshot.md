## tokenizes: tokens

```
error[1,9]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/(?<=a)+/"
```

## parses: errors

```
warning[1,9]:invalid-regular-expression
```

## prints {"mode":"beautify"}: code

```
throws: Invalid regular expression: /(?<=a)+/: Nothing to repeat (1:1)
```
