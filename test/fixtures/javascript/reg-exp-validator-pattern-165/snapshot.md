## tokenizes: tokens

```
regexp[0,31|1,29|30,31]=/\p{Any}\p{ASCII}\p{Assigned}/u ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: Literal[0,31] raw="/\\p{Any}\\p{ASCII}\\p{Assigned}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Any}\p{ASCII}\p{Assigned}/u;
```
