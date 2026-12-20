## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] at-keyword[44,50|45,50] whitespace[50,51] ident[51,52] left-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,65] right-curly-bracket[65,66] right-curly-bracket[66,67] at-keyword[67,73|68,73] whitespace[73,74] ident[74,75] left-curly-bracket[75,76] delim[76,77] ident[77,78] left-curly-bracket[78,79] ident[79,84] colon[84,85] ident[85,88] right-curly-bracket[88,89] right-curly-bracket[89,90] at-keyword[90,96|91,96] whitespace[96,97] ident[97,98] left-curly-bracket[98,99] delim[99,100] ident[100,101] left-curly-bracket[101,102] ident[102,107] colon[107,108] ident[108,111] right-curly-bracket[111,112] right-curly-bracket[112,113] right-curly-bracket[113,114] end=114
```

## parses: tree

```
Stylesheet[0,114]
  rules: AtRule[0,114] name="media" name[1,6] block[10,114]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,34] name="layer" name[12,17] block[19,34]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="a"
      rules: QualifiedRule[20,33] block[22,33]
        prelude[0]: Delim[20,21] value="."
        prelude[1]: Ident[21,22] value="d"
        declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
          value: Ident[29,32] value="red"
    rules[1]: QualifiedRule[34,44] block[36,44]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,36] value="q"
      declarations: Declaration[37,43] name="left" name[37,41] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
    rules[2]: AtRule[44,67] name="layer" name[45,50] block[52,67]
      prelude[0]: Whitespace[50,51] value=" "
      prelude[1]: Ident[51,52] value="a"
      rules: QualifiedRule[53,66] block[55,66]
        prelude[0]: Delim[53,54] value="."
        prelude[1]: Ident[54,55] value="c"
        declarations: Declaration[56,65] name="color" name[56,61] value[62,65]
          value: Ident[62,65] value="red"
    rules[3]: AtRule[67,90] name="layer" name[68,73] block[75,90]
      prelude[0]: Whitespace[73,74] value=" "
      prelude[1]: Ident[74,75] value="a"
      rules: QualifiedRule[76,89] block[78,89]
        prelude[0]: Delim[76,77] value="."
        prelude[1]: Ident[77,78] value="b"
        declarations: Declaration[79,88] name="color" name[79,84] value[85,88]
          value: Ident[85,88] value="red"
    rules[4]: AtRule[90,113] name="layer" name[91,96] block[98,113]
      prelude[0]: Whitespace[96,97] value=" "
      prelude[1]: Ident[97,98] value="a"
      rules: QualifiedRule[99,112] block[101,112]
        prelude[0]: Delim[99,100] value="."
        prelude[1]: Ident[100,101] value="a"
        declarations: Declaration[102,111] name="color" name[102,107] value[108,111]
          value: Ident[108,111] value="red"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer a {
    .d {
      color: red;
    }
  }
  .q {
    left: 0;
  }
  @layer a {
    .c {
      color: red;
    }
  }
  @layer a {
    .b {
      color: red;
    }
  }
  @layer a {
    .a {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer a{.a,.b,.c,.d{color:red}}.q{left:0}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer a{.d{color:red}}.q{left:0}@layer a{.c{color:red}}@layer a{.b{color:red}}@layer a{.a{color:red}}}
```
