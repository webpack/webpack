## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] whitespace[14,15] dimension[15,17|15,16|16,17]integer comma[17,18] ident[18,19] whitespace[19,20] dimension[20,22|20,21|21,22]integer comma[22,23] ident[23,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer semicolon[27,28] ident[28,38] colon[38,39] ident[39,48] whitespace[48,49] dimension[49,51|49,50|50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[1,52]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="transition" name[2,12] value[13,27]
      value[0]: Ident[13,14] value="a"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,17] name="s" value=1 integer name[16,17] value[15,16]
      value[3]: Comma[17,18] value=","
      value[4]: Ident[18,19] value="b"
      value[5]: Whitespace[19,20] value=" "
      value[6]: Dimension[20,22] name="s" value=2 integer name[21,22] value[20,21]
      value[7]: Comma[22,23] value=","
      value[8]: Ident[23,24] value="c"
      value[9]: Whitespace[24,25] value=" "
      value[10]: Dimension[25,27] name="s" value=3 integer name[26,27] value[25,26]
    declarations[1]: Declaration[28,51] name="transition" name[28,38] value[39,51]
      value[0]: Ident[39,48] value="-webkit-a"
      value[1]: Whitespace[48,49] value=" "
      value[2]: Dimension[49,51] name="s" value=1 integer name[50,51] value[49,50]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    a 1s,
    b 2s,
    c 3s;
  transition: -webkit-a 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a 1s,b 2s,c 3s;transition:-webkit-a 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:a 1s,b 2s,c 3s;transition:-webkit-a 1s}
```
