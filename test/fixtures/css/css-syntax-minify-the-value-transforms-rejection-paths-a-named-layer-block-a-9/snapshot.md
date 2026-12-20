## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,22] comma[22,23] delim[23,24] ident[24,27] left-curly-bracket[27,28] ident[28,34] colon[34,35] ident[35,46] semicolon[46,47] ident[47,54] colon[54,55] number[55,57]number right-curly-bracket[57,58] delim[58,59] ident[59,60] left-curly-bracket[60,61] ident[61,62] colon[62,63] number[63,64]integer right-curly-bracket[64,65] right-curly-bracket[65,66] at-keyword[66,72|67,72] whitespace[72,73] ident[73,74] delim[74,75] ident[75,76] delim[76,77] ident[77,78] left-curly-bracket[78,79] delim[79,80] ident[80,81] left-curly-bracket[81,82] ident[82,83] colon[83,84] number[84,85]integer right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules[0]: AtRule[0,66] name="layer" name[1,6] block[10,66]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Delim[8,9] value="."
    prelude[3]: Ident[9,10] value="b"
    rules[0]: QualifiedRule[11,18] block[13,18]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="p"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Number[16,17] value=1 integer value[16,17]
    rules[1]: QualifiedRule[18,58] block[27,58]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,22] value="chk"
      prelude[2]: Comma[22,23] value=","
      prelude[3]: Delim[23,24] value="."
      prelude[4]: Ident[24,27] value="rad"
      declarations[0]: Declaration[28,46] name="cursor" name[28,34] value[35,46]
        value: Ident[35,46] value="not-allowed"
      declarations[1]: Declaration[47,57] name="opacity" name[47,54] value[55,57]
        value: Number[55,57] value=0.2 value[55,57]
    rules[2]: QualifiedRule[58,65] block[60,65]
      prelude[0]: Delim[58,59] value="."
      prelude[1]: Ident[59,60] value="r"
      declarations: Declaration[61,64] name="c" name[61,62] value[63,64]
        value: Number[63,64] value=3 integer value[63,64]
  rules[1]: AtRule[66,87] name="layer" name[67,72] block[78,87]
    prelude[0]: Whitespace[72,73] value=" "
    prelude[1]: Ident[73,74] value="a"
    prelude[2]: Delim[74,75] value="."
    prelude[3]: Ident[75,76] value="b"
    prelude[4]: Delim[76,77] value="."
    prelude[5]: Ident[77,78] value="c"
    rules: QualifiedRule[79,86] block[81,86]
      prelude[0]: Delim[79,80] value="."
      prelude[1]: Ident[80,81] value="q"
      declarations: Declaration[82,85] name="c" name[82,83] value[84,85]
        value: Number[84,85] value=2 integer value[84,85]
```

## prints {"mode":"beautify"}: code

```
@layer a.b {
  .p {
    c: 1;
  }
  .chk,
  .rad {
    cursor: not-allowed;
    opacity: 0.2;
  }
  .r {
    c: 3;
  }
}
@layer a.b.c {
  .q {
    c: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a.b{.p{c:1}.chk,.rad{cursor:not-allowed;opacity:.2}.r{c:3}}@layer a.b.c{.q{c:2}}
```

## prints {"mode":"copy"}: code

```
@layer a.b{.p{c:1}.chk,.rad{cursor:not-allowed;opacity:.2}.r{c:3}}@layer a.b.c{.q{c:2}}
```
