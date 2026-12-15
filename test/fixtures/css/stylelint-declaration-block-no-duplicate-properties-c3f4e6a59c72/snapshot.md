## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer semicolon[16,17] whitespace[17,18] ident[18,23] colon[23,24] whitespace[24,25] dimension[25,30|25,28|28,30]integer semicolon[30,31] whitespace[31,32] ident[32,38] colon[38,39] whitespace[39,40] dimension[40,45|40,43|43,45]integer semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,16] name="width" name[4,9] value[11,16]
      value: Dimension[11,16] name="vw" value=100 integer name[14,16] value[11,14]
    declarations[1]: Declaration[18,30] name="width" name[18,23] value[25,30]
      value: Dimension[25,30] name="vw" value=100 integer name[28,30] value[25,28]
    declarations[2]: Declaration[32,45] name="height" name[32,38] value[40,45]
      value: Dimension[40,45] name="vh" value=100 integer name[43,45] value[40,43]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100vw;
  width: 100vw;
  height: 100vh;
}

```

## prints {"mode":"minify"}: code

```
p{width:100vw;height:100vh}
```

## prints {"mode":"copy"}: code

```
p { width: 100vw; width: 100vw; height: 100vh; }
```
