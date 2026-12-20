## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] dimension[25,31|25,28|28,31]integer semicolon[31,32] whitespace[32,33] ident[33,39] colon[39,40] whitespace[40,41] dimension[41,46|41,44|44,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="width" name[4,9] value[11,16]
      value: Dimension[11,16] name="vw" value=100 integer name[14,16] value[11,14]
    declarations[1]: Declaration[18,31] name="width" name[18,23] value[25,31]
      value: Dimension[25,31] name="dvw" value=100 integer name[28,31] value[25,28]
    declarations[2]: Declaration[33,46] name="height" name[33,39] value[41,46]
      value: Dimension[41,46] name="vh" value=100 integer name[44,46] value[41,44]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100vw;
  width: 100dvw;
  height: 100vh;
}

```

## prints {"mode":"minify"}: code

```
p{width:100vw;width:100dvw;height:100vh}
```

## prints {"mode":"copy"}: code

```
p { width: 100vw; width: 100dvw; height: 100vh; }
```
