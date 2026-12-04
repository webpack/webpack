## tokenizes: tokens

```
regexp[0,5|1,4]=/a{1/ ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] raw="/a{1/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a{1/;
```
