## tokenizes: tokens

```
regexp[0,24|1,22|23,24]=/[[a-z]&&[aeiou]&&[a]]/v ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: Literal[0,24] raw="/[[a-z]&&[aeiou]&&[a]]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[[a-z]&&[aeiou]&&[a]]/v;
```
