## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] whitespace[30,31] ident[31,37] colon[37,38] whitespace[38,39] dimension[39,44|39,42|42,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="width" name[4,9] value[11,16]
      value: Dimension[11,16] name="vw" value=100 integer name[14,16] value[11,14]
    declarations[1]: Declaration[18,29] name="width" name[18,23] value[25,29]
      value: Dimension[25,29] name="vw" value=50 integer name[27,29] value[25,27]
    declarations[2]: Declaration[31,44] name="height" name[31,37] value[39,44]
      value: Dimension[39,44] name="vh" value=100 integer name[42,44] value[39,42]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100vw;
  width: 50vw;
  height: 100vh;
}

```

## prints {"mode":"minify"}: code

```
p{width:50vw;height:100vh}
```

## prints {"mode":"copy"}: code

```
p { width: 100vw; width: 50vw; height: 100vh; }
```
