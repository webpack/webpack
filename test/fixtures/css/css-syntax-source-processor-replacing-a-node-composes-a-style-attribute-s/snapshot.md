## tokenizes: tokens

```
ident[0,10] colon[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] ident[15,28] colon[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] ident[33,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,61] colon[61,62] dimension[62,65|62,63|63,65]integer end=65
```

## parses: tree

```
Stylesheet[0,65]
```

## parses: errors

```
error[65,65]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents","visit":{"types":["Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:0"}]}}: code

```
padding:0;margin-bottom:1px;margin-left:2px;margin-right:2px
```

## prints {"mode":"minify","as":"block-contents","visit":{"types":["Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:0"}]}}: visits

```
Declaration[0,14] name="margin-top" !replace
Declaration[65,74] name="padding"
Declaration[15,32] name="margin-bottom"
Declaration[33,48] name="margin-left"
Declaration[49,65] name="margin-right"
```

## prints {"mode":"copy"}: code

```
margin-top:1px;margin-bottom:1px;margin-left:2px;margin-right:2px
```

## prints {"mode":"minify","as":"block-contents","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","name":"margin-top","do":"replace","with":"padding:0"}]}}: visits

```
Declaration[0,14] !replace
Declaration[65,74]
Declaration[15,32]
Declaration[33,48]
Declaration[49,65]
```
