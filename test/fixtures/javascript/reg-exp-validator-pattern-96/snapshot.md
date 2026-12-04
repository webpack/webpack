## tokenizes: tokens

```
regexp[0,18|1,16|17,18]=/\u{41}\u{1F600}/u ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: Literal[0,18] raw="/\\u{41}\\u{1F600}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\u{41}\u{1F600}/u;
```
