## tokenizes: tokens

```
regexp[0,30|1,28|29,30]=/[\ud83d\ude00-\ud83d\ude4f]/u ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: Literal[0,30] raw="/[\\ud83d\\ude00-\\ud83d\\ude4f]/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\ud83d\ude00-\ud83d\ude4f]/u;
```
