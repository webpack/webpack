## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,17|6,15|4,6]/* whitespace[17,19] ident[19,22] colon[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[19,28] name="top" name[19,22] value[24,28]
      value: Dimension[24,28] name="px" value=15 integer name[26,28] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px}
```

## prints {"mode":"copy"}: code

```
a { /* comment */
 top: 15px;
}
```
