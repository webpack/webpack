## tokenizes: tokens

```
regexp[0,14|1,12|13,14]=/[\x41-\x5a]/u ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/[\\x41-\\x5a]/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\x41-\x5a]/u;
```
