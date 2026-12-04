## tokenizes: tokens

```
regexp[0,25|1,23|24,25]=/\p{Script=Nag_Mundari}/u ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: Literal[0,25] raw="/\\p{Script=Nag_Mundari}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Script=Nag_Mundari}/u;
```
