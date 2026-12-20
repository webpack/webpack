## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] number[25,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,32] block[6,32]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,31] block[10,31]
        prelude[0]: Ident[8,9] value="c"
        prelude[1]: Whitespace[9,10] value=" "
        rules: QualifiedRule[12,30] block[14,30]
          prelude[0]: Ident[12,13] value="d"
          prelude[1]: Whitespace[13,14] value=" "
          rules: QualifiedRule[16,29] block[18,29]
            prelude[0]: Ident[16,17] value="e"
            prelude[1]: Whitespace[17,18] value=" "
            declarations: Declaration[20,26] name="top" name[20,23] value[25,26]
              value: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    c {
      d {
        e {
          top: 0;
        }
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{c{d{e{top:0}}}}}
```

## prints {"mode":"copy"}: code

```
a { b { c { d { e { top: 0; }}}}}
```
