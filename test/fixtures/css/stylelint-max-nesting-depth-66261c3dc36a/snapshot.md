## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] number[28,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,33] name="media" name[5,10] block[17,33]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,16] value="print"
      prelude[2]: Whitespace[16,17] value=" "
      rules: QualifiedRule[19,32] block[21,32]
        prelude[0]: Ident[19,20] value="b"
        prelude[1]: Whitespace[20,21] value=" "
        declarations: Declaration[23,29] name="top" name[23,26] value[28,29]
          value: Number[28,29] value=0 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  @media print {
    b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media print{b{top:0}}}
```

## prints {"mode":"copy"}: code

```
a { @media print { b { top: 0; }}}
```
