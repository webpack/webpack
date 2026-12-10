## tokenizes: tokens

```
regexp[0,9|1,7|8,9]=/[a--b]/v ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/[a--b]/v"
```

## prints {"mode":"beautify"}: code

```
/[a--b]/v;
```
