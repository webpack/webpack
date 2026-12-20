## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] dimension[26,31|26,29|29,31]integer semicolon[31,32] whitespace[32,33] ident[33,38] colon[38,39] whitespace[39,40] dimension[40,46|40,43|43,46]integer whitespace[46,47] delim[47,48] ident[48,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="width" name[4,9] value[11,16]
      value: Dimension[11,16] name="vw" value=100 integer name[14,16] value[11,14]
    declarations[1]: Declaration[18,31] name="height" name[18,24] value[26,31]
      value: Dimension[26,31] name="vh" value=100 integer name[29,31] value[26,29]
    declarations[2]: Declaration[33,57] name="width" important name[33,38] value[40,46]
      value: Dimension[40,46] name="dvw" value=100 integer name[43,46] value[40,43]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100vw;
  height: 100vh;
  width: 100dvw !important;
}

```

## prints {"mode":"minify"}: code

```
p{width:100vw;height:100vh;width:100dvw!important}
```

## prints {"mode":"copy"}: code

```
p { width: 100vw; height: 100vh; width: 100dvw !important; }
```
