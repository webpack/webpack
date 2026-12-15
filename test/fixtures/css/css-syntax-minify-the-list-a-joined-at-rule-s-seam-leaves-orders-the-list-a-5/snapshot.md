## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,23] left-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] right-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] at-keyword[48,54|49,54] whitespace[54,55] ident[55,60] left-curly-bracket[60,61] delim[61,62] ident[62,63] left-curly-bracket[63,64] ident[64,69] colon[69,70] ident[70,73] right-curly-bracket[73,74] right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,76] name="media" name[1,6] block[10,76]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,38] name="media" name[12,17] block[23,38]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,23] value="print"
      rules: QualifiedRule[24,37] block[26,37]
        prelude[0]: Delim[24,25] value="."
        prelude[1]: Ident[25,26] value="b"
        declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
          value: Ident[33,36] value="red"
    rules[1]: QualifiedRule[38,48] block[40,48]
      prelude[0]: Delim[38,39] value="."
      prelude[1]: Ident[39,40] value="q"
      declarations: Declaration[41,47] name="left" name[41,45] value[46,47]
        value: Number[46,47] value=0 integer value[46,47]
    rules[2]: AtRule[48,75] name="media" name[49,54] block[60,75]
      prelude[0]: Whitespace[54,55] value=" "
      prelude[1]: Ident[55,60] value="print"
      rules: QualifiedRule[61,74] block[63,74]
        prelude[0]: Delim[61,62] value="."
        prelude[1]: Ident[62,63] value="a"
        declarations: Declaration[64,73] name="color" name[64,69] value[70,73]
          value: Ident[70,73] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @media print {
    .b {
      color: red;
    }
  }
  .q {
    left: 0;
  }
  @media print {
    .a {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@media print{.b{color:red}}.q{left:0}@media print{.a{color:red}}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media all{@media print{.a,.b{color:red}}.q{left:0}}
```

## prints {"mode":"copy"}: code

```
@media all{@media print{.b{color:red}}.q{left:0}@media print{.a{color:red}}}
```
