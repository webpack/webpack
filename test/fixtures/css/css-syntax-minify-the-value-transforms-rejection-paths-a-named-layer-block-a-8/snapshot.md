## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,22] left-curly-bracket[22,23] ident[23,29] colon[29,30] ident[30,41] semicolon[41,42] ident[42,49] colon[49,50] number[50,52]number right-curly-bracket[52,53] right-curly-bracket[53,54] at-keyword[54,60|55,60] whitespace[60,61] ident[61,62] delim[62,63] ident[63,64] delim[64,65] ident[65,66] left-curly-bracket[66,67] delim[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,71] colon[71,72] number[72,73]integer right-curly-bracket[73,74] right-curly-bracket[74,75] at-keyword[75,81|76,81] whitespace[81,82] ident[82,83] delim[83,84] ident[84,85] left-curly-bracket[85,86] delim[86,87] ident[87,90] left-curly-bracket[90,91] ident[91,97] colon[97,98] ident[98,109] semicolon[109,110] ident[110,117] colon[117,118] number[118,120]number right-curly-bracket[120,121] delim[121,122] ident[122,123] left-curly-bracket[123,124] ident[124,125] colon[125,126] number[126,127]integer right-curly-bracket[127,128] right-curly-bracket[128,129] end=129
```

## parses: tree

```
Stylesheet[0,129]
  rules[0]: AtRule[0,54] name="layer" name[1,6] block[10,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Delim[8,9] value="."
    prelude[3]: Ident[9,10] value="b"
    rules[0]: QualifiedRule[11,18] block[13,18]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="p"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Number[16,17] value=1 integer value[16,17]
    rules[1]: QualifiedRule[18,53] block[22,53]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,22] value="chk"
      declarations[0]: Declaration[23,41] name="cursor" name[23,29] value[30,41]
        value: Ident[30,41] value="not-allowed"
      declarations[1]: Declaration[42,52] name="opacity" name[42,49] value[50,52]
        value: Number[50,52] value=0.2 value[50,52]
  rules[1]: AtRule[54,75] name="layer" name[55,60] block[66,75]
    prelude[0]: Whitespace[60,61] value=" "
    prelude[1]: Ident[61,62] value="a"
    prelude[2]: Delim[62,63] value="."
    prelude[3]: Ident[63,64] value="b"
    prelude[4]: Delim[64,65] value="."
    prelude[5]: Ident[65,66] value="c"
    rules: QualifiedRule[67,74] block[69,74]
      prelude[0]: Delim[67,68] value="."
      prelude[1]: Ident[68,69] value="q"
      declarations: Declaration[70,73] name="c" name[70,71] value[72,73]
        value: Number[72,73] value=2 integer value[72,73]
  rules[2]: AtRule[75,129] name="layer" name[76,81] block[85,129]
    prelude[0]: Whitespace[81,82] value=" "
    prelude[1]: Ident[82,83] value="a"
    prelude[2]: Delim[83,84] value="."
    prelude[3]: Ident[84,85] value="b"
    rules[0]: QualifiedRule[86,121] block[90,121]
      prelude[0]: Delim[86,87] value="."
      prelude[1]: Ident[87,90] value="rad"
      declarations[0]: Declaration[91,109] name="cursor" name[91,97] value[98,109]
        value: Ident[98,109] value="not-allowed"
      declarations[1]: Declaration[110,120] name="opacity" name[110,117] value[118,120]
        value: Number[118,120] value=0.2 value[118,120]
    rules[1]: QualifiedRule[121,128] block[123,128]
      prelude[0]: Delim[121,122] value="."
      prelude[1]: Ident[122,123] value="r"
      declarations: Declaration[124,127] name="c" name[124,125] value[126,127]
        value: Number[126,127] value=3 integer value[126,127]
```

## prints {"mode":"beautify"}: code

```
@layer a.b {
  .p {
    c: 1;
  }
  .chk {
    cursor: not-allowed;
    opacity: 0.2;
  }
}
@layer a.b.c {
  .q {
    c: 2;
  }
}
@layer a.b {
  .rad {
    cursor: not-allowed;
    opacity: 0.2;
  }
  .r {
    c: 3;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a.b{.p{c:1}.chk,.rad{cursor:not-allowed;opacity:.2}.r{c:3}}@layer a.b.c{.q{c:2}}
```

## prints {"mode":"copy"}: code

```
@layer a.b{.p{c:1}.chk{cursor:not-allowed;opacity:.2}}@layer a.b.c{.q{c:2}}@layer a.b{.rad{cursor:not-allowed;opacity:.2}.r{c:3}}
```
