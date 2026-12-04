## tokenizes: tokens

```
regexp[0,7|1,5|6,7]=/[\-]/u ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,7] raw="/[\\-]/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\-]/u;
```
