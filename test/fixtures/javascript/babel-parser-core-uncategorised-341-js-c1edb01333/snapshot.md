## tokenizes: tokens

```
{[0,1] }[1,2] regexp[2,5|3,4]=/=/ end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body[0]: BlockStatement[0,2]
  body[1]: ExpressionStatement[2,5]
    expression: Literal[2,5] raw="/=/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
{}/=/;
```
