## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] at-keyword[8,14|9,14] whitespace[14,15] ident[15,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,38] block[6,38]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: AtRule[8,37] name="media" name[9,14] block[21,37]
        prelude[0]: Whitespace[14,15] value=" "
        prelude[1]: Ident[15,20] value="print"
        prelude[2]: Whitespace[20,21] value=" "
        rules: QualifiedRule[23,36] block[25,36]
          prelude[0]: Ident[23,24] value="c"
          prelude[1]: Whitespace[24,25] value=" "
          declarations: Declaration[27,33] name="top" name[27,30] value[32,33]
            value: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    @media print {
      c {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{@media print{c{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { b { @media print { c { top: 0; }}}}
```
