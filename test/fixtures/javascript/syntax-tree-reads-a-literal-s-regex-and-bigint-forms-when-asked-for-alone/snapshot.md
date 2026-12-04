## tokenizes: tokens

```
num[0,3]=10n ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,3] value=10n raw="10n"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
10n;
```
