## tokenizes: tokens

```
error[1,11]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: Literal[0,11] raw="/(?<=a){2}/"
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
throws: Invalid regular expression: /(?<=a){2}/: Nothing to repeat (1:1)
```
