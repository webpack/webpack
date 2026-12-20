## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] at-keyword[10,16|11,16] whitespace[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,9] block[7,9]
    prelude[0]: Ident[5,6] value="b"
    prelude[1]: Whitespace[6,7] value=" "
  rules[2]: AtRule[10,40] name="media" name[11,16] block[23,40]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Ident[17,22] value="print"
    prelude[2]: Whitespace[22,23] value=" "
    rules[0]: QualifiedRule[27,31] block[29,31]
      prelude[0]: Ident[27,28] value="c"
      prelude[1]: Whitespace[28,29] value=" "
    rules[1]: QualifiedRule[34,38] block[36,38]
      prelude[0]: Ident[34,35] value="d"
      prelude[1]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
}
@media print {
  c {
  }
  d {
  }
}

```

## prints {"mode":"copy"}: code

```
a {}
b {}
@media print {
  c {}
  d {}
}

```
