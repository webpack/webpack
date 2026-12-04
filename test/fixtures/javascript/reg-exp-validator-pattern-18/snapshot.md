## tokenizes: tokens

```
error[1,5]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] raw="/{1}/"
```

## parses: errors

```
warning[1,5]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /{1}/: Nothing to repeat (1:1)
```
