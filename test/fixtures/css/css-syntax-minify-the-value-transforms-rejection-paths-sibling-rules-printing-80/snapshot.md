## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] delim[8,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] dimension[16,19|16,17|17,19]integer right-curly-bracket[19,20] right-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,26] colon[26,27] number[27,28]integer semicolon[28,29] delim[29,30] whitespace[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,7] name="top" name[2,5] value[6,7]
      value: Number[6,7] value=0 integer value[6,7]
    rules: QualifiedRule[8,20] block[11,20]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Whitespace[9,10] value=" "
      prelude[2]: Ident[10,11] value="i"
      declarations: Declaration[12,19] name="top" name[12,15] value[16,19]
        value: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
  rules[1]: QualifiedRule[21,42] block[22,42]
    prelude: Ident[21,22] value="b"
    declarations: Declaration[23,28] name="top" name[23,26] value[27,28]
      value: Number[27,28] value=0 integer value[27,28]
    rules: QualifiedRule[29,41] block[32,41]
      prelude[0]: Delim[29,30] value="&"
      prelude[1]: Whitespace[30,31] value=" "
      prelude[2]: Ident[31,32] value="i"
      declarations: Declaration[33,40] name="top" name[33,36] value[37,40]
        value: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  & i {
    top: 1px;
  }
}
b {
  top: 0;
  & i {
    top: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
a{top:0;& i{top:1px}}b{top:0;& i{top:1px}}
```

## prints {"mode":"copy"}: code

```
a{top:0;& i{top:1px}}b{top:0;& i{top:1px}}
```
