## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] number[28,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[13,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    rules: QualifiedRule[15,33] block[17,33]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      rules: QualifiedRule[19,32] block[21,32]
        prelude[0]: Ident[19,20] value="b"
        prelude[1]: Whitespace[20,21] value=" "
        declarations: Declaration[23,29] name="top" name[23,26] value[28,29]
          value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
@media print {
  a {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{a{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
@media print { a { b { top: 0; }}}
```
