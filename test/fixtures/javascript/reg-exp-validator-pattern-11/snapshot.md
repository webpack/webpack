## tokenizes: tokens

```
regexp[0,29|1,28]=/a*?b+?c??d{2}?e{2,}?f{2,3}?/ ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: Literal[0,29] raw="/a*?b+?c??d{2}?e{2,}?f{2,3}?/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a*?b+?c??d{2}?e{2,}?f{2,3}?/;
```
