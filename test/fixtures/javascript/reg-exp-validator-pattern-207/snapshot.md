## tokenizes: tokens

```
regexp[0,19|1,17|18,19]=/[\q{a\u{1F600}}]/v ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: Literal[0,19] raw="/[\\q{a\\u{1F600}}]/v"
```

## prints {"mode":"beautify"}: code

```
/[\q{a\u{1F600}}]/v;
```
