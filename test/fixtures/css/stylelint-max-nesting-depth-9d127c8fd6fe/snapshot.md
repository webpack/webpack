## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[13,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,38] block[17,38]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      rules: QualifiedRule[19,37] block[21,37]
        prelude[0]: Ident[19,20] value="b"
        prelude[1]: Whitespace[20,21] value=" "
        rules: QualifiedRule[23,36] block[25,36]
          prelude[0]: Ident[23,24] value="c"
          prelude[1]: Whitespace[24,25] value=" "
          declarations: Declaration[27,33] name="top" name[27,30] value[32,33]
            value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    b {
      c {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{b{c{top:0}}}}
```

## prints {"mode":"copy"}: code

```
@media print { a { b { c { top: 0; }}}}
```
