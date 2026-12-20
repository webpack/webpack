## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] left-curly-bracket[13,14] ident[14,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] whitespace[30,31] ident[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,47] right-curly-bracket[47,48] right-curly-bracket[48,49] whitespace[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: AtRule[0,30] name="media" name[1,6] block[12,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules: QualifiedRule[13,29] block[13,29]
      rules: QualifiedRule[14,28] block[17,28]
        prelude[0]: Ident[14,15] value="y"
        prelude[1]: Whitespace[15,16] value=" "
        prelude[2]: Ident[16,17] value="z"
        declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
          value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[31,34] block[32,34]
    prelude: Ident[31,32] value="x"
  rules[2]: QualifiedRule[34,49] block[34,49]
    rules: QualifiedRule[35,48] block[36,48]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,47] name="color" name[37,42] value[43,47]
        value: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media print {
   {
    y z {
      color: red;
    }
  }
}
x {
}
 {
  a {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{{y z{color:red}}}{a{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media print{{y z{color:red}}}
x{}{a{color:blue}}

```
