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

## prints {"mode":"beautify"}: code

```
{}
/=/;
```

## prints {"mode":"minify"}: code

```
{}/=/;
```

## prints {"mode":"copy"}: code

```
{}/=/
```
