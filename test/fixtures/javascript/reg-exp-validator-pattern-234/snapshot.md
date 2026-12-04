## tokenizes: tokens

```
regexp[0,25|1,23|24,25]=/[\p{RGI_Emoji}--\q{x}]/v ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: Literal[0,25] raw="/[\\p{RGI_Emoji}--\\q{x}]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\p{RGI_Emoji}--\q{x}]/v;
```
