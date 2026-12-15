## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,8|3,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] right-curly-bracket[18,19] at-keyword[19,25|20,25] whitespace[25,26] ident[26,27] left-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    rules[0]: AtRule[2,19] name="media" name[3,8] block[10,19]
      prelude[0]: Whitespace[8,9] value=" "
      prelude[1]: Ident[9,10] value="x"
      rules: QualifiedRule[11,18] block[13,18]
        prelude[0]: Delim[11,12] value="."
        prelude[1]: Ident[12,13] value="p"
        declarations: Declaration[14,17] name="t" name[14,15] value[16,17]
          value: Number[16,17] value=0 integer value[16,17]
    rules[1]: AtRule[19,36] name="media" name[20,25] block[27,36]
      prelude[0]: Whitespace[25,26] value=" "
      prelude[1]: Ident[26,27] value="x"
      rules: QualifiedRule[28,35] block[30,35]
        prelude[0]: Delim[28,29] value="."
        prelude[1]: Ident[29,30] value="q"
        declarations: Declaration[31,34] name="t" name[31,32] value[33,34]
          value: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  @media x {
    .p {
      t: 0;
    }
  }
  @media x {
    .q {
      t: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{@media x{.p,.q{t:0}}}
```

## prints {"mode":"copy"}: code

```
a{@media x{.p{t:0}}@media x{.q{t:0}}}
```
