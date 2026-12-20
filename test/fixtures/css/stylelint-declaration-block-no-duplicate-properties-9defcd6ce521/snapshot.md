## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer whitespace[16,17] delim[17,18] ident[18,27] semicolon[27,28] whitespace[28,29] ident[29,35] colon[35,36] whitespace[36,37] dimension[37,42|37,40|40,42]integer semicolon[42,43] whitespace[43,44] ident[44,49] colon[49,50] whitespace[50,51] dimension[51,57|51,54|54,57]integer semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="width" important name[4,9] value[11,16]
      value: Dimension[11,16] name="vw" value=100 integer name[14,16] value[11,14]
    declarations[1]: Declaration[29,42] name="height" name[29,35] value[37,42]
      value: Dimension[37,42] name="vh" value=100 integer name[40,42] value[37,40]
    declarations[2]: Declaration[44,57] name="width" name[44,49] value[51,57]
      value: Dimension[51,57] name="dvw" value=100 integer name[54,57] value[51,54]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100vw !important;
  height: 100vh;
  width: 100dvw;
}

```

## prints {"mode":"minify"}: code

```
p{width:100vw!important;height:100vh;width:100dvw}
```

## prints {"mode":"copy"}: code

```
p { width: 100vw !important; height: 100vh; width: 100dvw; }
```
