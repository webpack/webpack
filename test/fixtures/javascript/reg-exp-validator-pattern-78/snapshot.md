## tokenizes: tokens

```
regexp[0,14|1,13]=/\d\D\s\S\w\W/ ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/\\d\\D\\s\\S\\w\\W/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\d\D\s\S\w\W/;
```
