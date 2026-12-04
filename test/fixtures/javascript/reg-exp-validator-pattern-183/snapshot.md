## tokenizes: tokens

```
regexp[0,55|1,53|54,55]=/\p{RGI_Emoji_Flag_Sequence}\p{Emoji_Keycap_Sequence}/v ;[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: Literal[0,55] raw="/\\p{RGI_Emoji_Flag_Sequence}\\p{Emoji_Keycap_Sequence}/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{RGI_Emoji_Flag_Sequence}\p{Emoji_Keycap_Sequence}/v;
```
