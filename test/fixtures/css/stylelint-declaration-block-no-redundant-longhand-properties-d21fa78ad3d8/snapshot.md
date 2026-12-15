## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] whitespace[29,30] ident[30,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[2,55]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="padding-block-start" name[4,23] value[25,28]
      value: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
    declarations[1]: Declaration[30,52] name="padding-block-end" name[30,47] value[49,52]
      value: Dimension[49,52] name="px" value=2 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-block-start: 1px;
  padding-block-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-block:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { padding-block-start: 1px; padding-block-end: 2px; }
```
