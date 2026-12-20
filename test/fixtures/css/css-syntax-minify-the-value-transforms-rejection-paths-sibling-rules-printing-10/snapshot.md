## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] right-curly-bracket[19,20] ident[20,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] at-keyword[36,42|37,42] whitespace[42,43] ident[43,44] left-curly-bracket[44,45] delim[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,26] block[2,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,20] name="layer" name[4,9] block[11,20]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="l"
      rules: QualifiedRule[12,19] block[14,19]
        prelude[0]: Delim[12,13] value="."
        prelude[1]: Ident[13,14] value="a"
        declarations: Declaration[15,18] name="q" name[15,16] value[17,18]
          value: Number[17,18] value=1 integer value[17,18]
    declarations: Declaration[20,25] name="top" name[20,23] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
  rules[1]: QualifiedRule[26,33] block[28,33]
    prelude[0]: Delim[26,27] value="."
    prelude[1]: Ident[27,28] value="z"
    declarations: Declaration[29,32] name="t" name[29,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
  rules[2]: QualifiedRule[33,61] block[35,61]
    prelude[0]: Delim[33,34] value="."
    prelude[1]: Ident[34,35] value="p"
    rules: AtRule[36,60] name="layer" name[37,42] block[44,60]
      prelude[0]: Whitespace[42,43] value=" "
      prelude[1]: Ident[43,44] value="l"
      rules[0]: QualifiedRule[45,52] block[47,52]
        prelude[0]: Delim[45,46] value="."
        prelude[1]: Ident[46,47] value="a"
        declarations: Declaration[48,51] name="q" name[48,49] value[50,51]
          value: Number[50,51] value=1 integer value[50,51]
      rules[1]: QualifiedRule[52,59] block[54,59]
        prelude[0]: Delim[52,53] value="."
        prelude[1]: Ident[53,54] value="b"
        declarations: Declaration[55,58] name="w" name[55,56] value[57,58]
          value: Number[57,58] value=1 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
.p {
  @layer l {
    .a {
      q: 1;
    }
  }
  top: 0;
}
.z {
  t: 0;
}
.p {
  @layer l {
    .a {
      q: 1;
    }
    .b {
      w: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.p{@layer l{}top:0}.z{t:0}.p{@layer l{.a{q:1}.b{w:1}}}
```

## prints {"mode":"copy"}: code

```
.p{@layer l{.a{q:1}}top:0}.z{t:0}.p{@layer l{.a{q:1}.b{w:1}}}
```
