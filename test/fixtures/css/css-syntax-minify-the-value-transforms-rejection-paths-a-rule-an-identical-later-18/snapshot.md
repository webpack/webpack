## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] at-keyword[38,44|39,44] whitespace[44,45] ident[45,46] left-curly-bracket[46,47] delim[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] right-curly-bracket[54,55] delim[55,56] ident[56,58] left-curly-bracket[58,59] ident[59,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] at-keyword[63,69|64,69] whitespace[69,70] ident[70,71] left-curly-bracket[71,72] delim[72,73] ident[73,74] left-curly-bracket[74,75] ident[75,76] colon[76,77] number[77,78]integer right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules[0]: AtRule[0,31] name="media" name[1,6] block[8,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules[0]: QualifiedRule[9,16] block[11,16]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="p"
      declarations: Declaration[12,15] name="x" name[12,13] value[14,15]
        value: Number[14,15] value=1 integer value[14,15]
    rules[1]: QualifiedRule[16,23] block[18,23]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="q"
      declarations: Declaration[19,22] name="y" name[19,20] value[21,22]
        value: Number[21,22] value=2 integer value[21,22]
    rules[2]: QualifiedRule[23,30] block[25,30]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="r"
      declarations: Declaration[26,29] name="z" name[26,27] value[28,29]
        value: Number[28,29] value=3 integer value[28,29]
  rules[1]: QualifiedRule[31,38] block[33,38]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="z"
    declarations: Declaration[34,37] name="t" name[34,35] value[36,37]
      value: Number[36,37] value=1 integer value[36,37]
  rules[2]: AtRule[38,55] name="media" name[39,44] block[46,55]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: Ident[45,46] value="a"
    rules: QualifiedRule[47,54] block[49,54]
      prelude[0]: Delim[47,48] value="."
      prelude[1]: Ident[48,49] value="p"
      declarations: Declaration[50,53] name="x" name[50,51] value[52,53]
        value: Number[52,53] value=1 integer value[52,53]
  rules[3]: QualifiedRule[55,63] block[58,63]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,58] value="z2"
    declarations: Declaration[59,62] name="t" name[59,60] value[61,62]
      value: Number[61,62] value=2 integer value[61,62]
  rules[4]: AtRule[63,80] name="media" name[64,69] block[71,80]
    prelude[0]: Whitespace[69,70] value=" "
    prelude[1]: Ident[70,71] value="a"
    rules: QualifiedRule[72,79] block[74,79]
      prelude[0]: Delim[72,73] value="."
      prelude[1]: Ident[73,74] value="r"
      declarations: Declaration[75,78] name="z" name[75,76] value[77,78]
        value: Number[77,78] value=3 integer value[77,78]
```

## prints {"mode":"beautify"}: code

```
@media a {
  .p {
    x: 1;
  }
  .q {
    y: 2;
  }
  .r {
    z: 3;
  }
}
.z {
  t: 1;
}
@media a {
  .p {
    x: 1;
  }
}
.z2 {
  t: 2;
}
@media a {
  .r {
    z: 3;
  }
}

```

## prints {"mode":"minify"}: code

```
@media a{.q{y:2}}.z{t:1}@media a{.p{x:1}}.z2{t:2}@media a{.r{z:3}}
```

## prints {"mode":"copy"}: code

```
@media a{.p{x:1}.q{y:2}.r{z:3}}.z{t:1}@media a{.p{x:1}}.z2{t:2}@media a{.r{z:3}}
```
