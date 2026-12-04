## tokenizes: tokens

```
regexp[0,16|1,14|15,16]=/a{4294967295}/u ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[0,16] raw="/a{4294967295}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a{4294967295}/u;
```
