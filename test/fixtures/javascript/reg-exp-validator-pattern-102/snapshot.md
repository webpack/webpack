## tokenizes: tokens

```
regexp[0,9|1,7|8,9]=/\ud83d/u ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/\\ud83d/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\ud83d/u;
```
