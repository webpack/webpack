## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] number[9,10]integer semicolon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,19] colon[19,20] whitespace[20,21] number[21,22]integer semicolon[22,23] whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,31] colon[31,32] whitespace[32,33] number[33,34]integer semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,10] name="top" name[4,7] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    rules: QualifiedRule[12,38] block[14,38]
      prelude[0]: Ident[12,13] value="b"
      prelude[1]: Whitespace[13,14] value=" "
      declarations: Declaration[16,22] name="top" name[16,19] value[21,22]
        value: Number[21,22] value=0 integer value[21,22]
      rules: QualifiedRule[24,37] block[26,37]
        prelude[0]: Ident[24,25] value="c"
        prelude[1]: Whitespace[25,26] value=" "
        declarations: Declaration[28,34] name="top" name[28,31] value[33,34]
          value: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0;
  b {
    top: 0;
    c {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{top:0;b{top:0;c{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { top: 0; b { top: 0; c { top: 0; }}}
```
