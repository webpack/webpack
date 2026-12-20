## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="padding" name[4,11] value[13,28]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,24] name="px" value=3 integer name[22,24] value[21,22]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Dimension[25,28] name="px" value=4 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 1px 2px 3px 4px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:1px 2px 3px 4px}
```

## prints {"mode":"copy"}: code

```
a { padding: 1px 2px 3px 4px; }
```
