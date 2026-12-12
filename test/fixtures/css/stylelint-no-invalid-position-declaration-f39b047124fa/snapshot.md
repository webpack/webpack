## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] semicolon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
```

## prints {"mode":"copy"}: code

```
--foo: red;
a { color: blue; }
```
