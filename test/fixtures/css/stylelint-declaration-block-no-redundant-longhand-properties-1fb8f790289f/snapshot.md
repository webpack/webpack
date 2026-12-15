## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] number[19,20]integer semicolon[20,21] whitespace[21,22] ident[22,28] colon[28,29] whitespace[29,30] number[30,31]integer semicolon[31,32] whitespace[32,33] ident[33,37] colon[37,38] whitespace[38,39] number[39,40]integer semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[12,20] name="right" name[12,17] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
    declarations[2]: Declaration[22,31] name="bottom" name[22,28] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
    declarations[3]: Declaration[33,40] name="left" name[33,37] value[39,40]
      value: Number[39,40] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{inset:0}
```

## prints {"mode":"copy"}: code

```
a { top: 0; right: 0; bottom: 0; left: 0; }
```
