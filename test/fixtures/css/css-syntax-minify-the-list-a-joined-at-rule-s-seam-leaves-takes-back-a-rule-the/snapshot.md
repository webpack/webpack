## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,39] right-curly-bracket[39,40] right-curly-bracket[40,41] at-keyword[41,47|42,47] whitespace[47,48] ident[48,53] left-curly-bracket[53,54] delim[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,62] colon[62,63] ident[63,67] right-curly-bracket[67,68] delim[68,69] ident[69,70] left-curly-bracket[70,71] ident[71,76] colon[76,77] ident[77,81] right-curly-bracket[81,82] right-curly-bracket[82,83] at-keyword[83,89|84,89] whitespace[89,90] ident[90,95] left-curly-bracket[95,96] delim[96,97] ident[97,98] left-curly-bracket[98,99] ident[99,104] colon[104,105] ident[105,108] right-curly-bracket[108,109] delim[109,110] ident[110,111] left-curly-bracket[111,112] ident[112,117] colon[117,118] ident[118,122] right-curly-bracket[122,123] right-curly-bracket[123,124] at-keyword[124,130|125,130] whitespace[130,131] ident[131,136] left-curly-bracket[136,137] delim[137,138] ident[138,139] left-curly-bracket[139,140] ident[140,145] colon[145,146] ident[146,150] right-curly-bracket[150,151] delim[151,152] ident[152,153] left-curly-bracket[153,154] ident[154,159] colon[159,160] ident[160,164] right-curly-bracket[164,165] right-curly-bracket[165,166] end=166
```

## parses: tree

```
Stylesheet[0,166]
  rules[0]: AtRule[0,41] name="media" name[1,6] block[12,41]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,26] block[15,26]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
        value: Ident[22,25] value="red"
    rules[1]: QualifiedRule[26,40] block[28,40]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="b"
      declarations: Declaration[29,39] name="color" name[29,34] value[35,39]
        value: Ident[35,39] value="blue"
  rules[1]: AtRule[41,83] name="media" name[42,47] block[53,83]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,53] value="print"
    rules[0]: QualifiedRule[54,68] block[56,68]
      prelude[0]: Delim[54,55] value="."
      prelude[1]: Ident[55,56] value="a"
      declarations: Declaration[57,67] name="color" name[57,62] value[63,67]
        value: Ident[63,67] value="blue"
    rules[1]: QualifiedRule[68,82] block[70,82]
      prelude[0]: Delim[68,69] value="."
      prelude[1]: Ident[69,70] value="b"
      declarations: Declaration[71,81] name="color" name[71,76] value[77,81]
        value: Ident[77,81] value="blue"
  rules[2]: AtRule[83,124] name="media" name[84,89] block[95,124]
    prelude[0]: Whitespace[89,90] value=" "
    prelude[1]: Ident[90,95] value="print"
    rules[0]: QualifiedRule[96,109] block[98,109]
      prelude[0]: Delim[96,97] value="."
      prelude[1]: Ident[97,98] value="a"
      declarations: Declaration[99,108] name="color" name[99,104] value[105,108]
        value: Ident[105,108] value="red"
    rules[1]: QualifiedRule[109,123] block[111,123]
      prelude[0]: Delim[109,110] value="."
      prelude[1]: Ident[110,111] value="b"
      declarations: Declaration[112,122] name="color" name[112,117] value[118,122]
        value: Ident[118,122] value="blue"
  rules[3]: AtRule[124,166] name="media" name[125,130] block[136,166]
    prelude[0]: Whitespace[130,131] value=" "
    prelude[1]: Ident[131,136] value="print"
    rules[0]: QualifiedRule[137,151] block[139,151]
      prelude[0]: Delim[137,138] value="."
      prelude[1]: Ident[138,139] value="a"
      declarations: Declaration[140,150] name="color" name[140,145] value[146,150]
        value: Ident[146,150] value="blue"
    rules[1]: QualifiedRule[151,165] block[153,165]
      prelude[0]: Delim[151,152] value="."
      prelude[1]: Ident[152,153] value="b"
      declarations: Declaration[154,164] name="color" name[154,159] value[160,164]
        value: Ident[160,164] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a {
    color: red;
  }
  .b {
    color: blue;
  }
}
@media print {
  .a {
    color: blue;
  }
  .b {
    color: blue;
  }
}
@media print {
  .a {
    color: red;
  }
  .b {
    color: blue;
  }
}
@media print {
  .a {
    color: blue;
  }
  .b {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a{color:red}.a,.b{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media print{.a{color:red}.b{color:blue}}@media print{.a{color:blue}.b{color:blue}}@media print{.a{color:red}.b{color:blue}}@media print{.a{color:blue}.b{color:blue}}
```
