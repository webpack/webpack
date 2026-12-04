## tokenizes: tokens

```
regexp[0,30|1,28|29,30]=/\p{Script_Extensions=Latin}/u ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: Literal[0,30] raw="/\\p{Script_Extensions=Latin}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Script_Extensions=Latin}/u;
```
