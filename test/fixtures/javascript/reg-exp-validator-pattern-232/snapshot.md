## tokenizes: tokens

```
regexp[0,19|1,17|18,19]=/[\p{L}&&\q{abc}]/v ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: Literal[0,19] raw="/[\\p{L}&&\\q{abc}]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\p{L}&&\q{abc}]/v;
```
