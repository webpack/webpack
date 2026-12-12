## tokenizes: tokens

```
ident[0,8] colon[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,13] colon[13,14] number[14,15]integer whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## prints {"mode":"copy"}: code

```
--custom: { a:1 }
```
