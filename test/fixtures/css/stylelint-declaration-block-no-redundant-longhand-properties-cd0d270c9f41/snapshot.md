## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] ident[22,28] colon[28,29] whitespace[29,30] ident[30,37] semicolon[37,38] whitespace[38,39] ident[39,43] colon[43,44] whitespace[44,45] number[45,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[12,20] name="right" name[12,17] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
    declarations[2]: Declaration[22,37] name="bottom" name[22,28] value[30,37]
      value: Ident[30,37] value="initial"
    declarations[3]: Declaration[39,46] name="left" name[39,43] value[45,46]
      value: Number[45,46] value=0 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  right: 0;
  bottom: initial;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:0 0 auto}
```

## prints {"mode":"copy"}: code

```
a { top: 0; right: 0; bottom: initial; left: 0; }
```
