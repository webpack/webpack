## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,28] ident[28,43] colon[43,44] whitespace[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,26] name="inset-block-start" name[4,21] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
    declarations[1]: Declaration[28,48] name="inset-block-end" name[28,43] value[45,48]
      value: Dimension[45,48] name="px" value=2 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  inset-block-start: 1px;
  inset-block-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{inset-block:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { inset-block-start: 1px; inset-block-end: 2px; }
```
