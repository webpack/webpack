## tokenizes: tokens

```
regexp[0,23|1,22]=/a*b+c?d{2}e{2,}f{2,3}/ ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: Literal[0,23] raw="/a*b+c?d{2}e{2,}f{2,3}/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a*b+c?d{2}e{2,}f{2,3}/;
```
