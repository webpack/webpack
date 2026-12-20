## tokenizes: tokens

```
regexp[0,18|1,16|17,18]=/[\p{RGI_Emoji}]/v ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: Literal[0,18] raw="/[\\p{RGI_Emoji}]/v"
```

## prints {"mode":"beautify"}: code

```
/[\p{RGI_Emoji}]/v;
```
