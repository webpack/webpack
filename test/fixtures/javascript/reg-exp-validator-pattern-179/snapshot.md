## tokenizes: tokens

```
regexp[0,16|1,14|15,16]=/\p{RGI_Emoji}/v ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[0,16] raw="/\\p{RGI_Emoji}/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{RGI_Emoji}/v;
```
