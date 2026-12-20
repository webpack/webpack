## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] number[25,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] ident[31,34] colon[34,35] whitespace[35,36] number[36,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,30] block[6,30]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      declarations: Declaration[8,14] name="top" name[8,11] value[13,14]
        value: Number[13,14] value=0 integer value[13,14]
      rules: QualifiedRule[16,29] block[18,29]
        prelude[0]: Ident[16,17] value="c"
        prelude[1]: Whitespace[17,18] value=" "
        declarations: Declaration[20,26] name="top" name[20,23] value[25,26]
          value: Number[25,26] value=0 integer value[25,26]
    declarations: Declaration[31,37] name="top" name[31,34] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    top: 0;
    c {
      top: 0;
    }
  }
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{b{top:0;c{top:0}}top:0}
```

## prints {"mode":"copy"}: code

```
a { b { top: 0; c { top: 0; }} top: 0; }
```
