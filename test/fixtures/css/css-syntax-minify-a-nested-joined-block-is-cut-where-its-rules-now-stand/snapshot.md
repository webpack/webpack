## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] at-keyword[25,31|26,31] whitespace[31,32] ident[32,37] left-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] delim[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,65] right-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,76] colon[76,77] string[77,96|78,95] right-curly-bracket[96,97] right-curly-bracket[97,98] at-keyword[98,104|99,104] whitespace[104,105] ident[105,110] left-curly-bracket[110,111] delim[111,112] ident[112,113] left-curly-bracket[113,114] ident[114,119] colon[119,120] ident[120,123] right-curly-bracket[123,124] right-curly-bracket[124,125] delim[125,126] ident[126,129] left-curly-bracket[129,130] ident[130,135] colon[135,136] ident[136,140] right-curly-bracket[140,141] at-keyword[141,147|142,147] whitespace[147,148] ident[148,153] left-curly-bracket[153,154] delim[154,155] ident[155,156] left-curly-bracket[156,157] ident[157,162] colon[162,163] ident[163,168] right-curly-bracket[168,169] right-curly-bracket[169,170] right-curly-bracket[170,171] delim[171,172] ident[172,175] left-curly-bracket[175,176] ident[176,181] colon[181,182] ident[182,187] right-curly-bracket[187,188] end=188
```

## parses: tree

```
Stylesheet[0,188]
  rules[0]: AtRule[0,171] name="supports" name[1,9] block[24,171]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules[0]: AtRule[25,98] name="media" name[26,31] block[37,98]
      prelude[0]: Whitespace[31,32] value=" "
      prelude[1]: Ident[32,37] value="print"
      rules[0]: QualifiedRule[38,51] block[40,51]
        prelude[0]: Delim[38,39] value="."
        prelude[1]: Ident[39,40] value="x"
        declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
          value: Ident[47,50] value="red"
      rules[1]: QualifiedRule[51,66] block[53,66]
        prelude[0]: Delim[51,52] value="."
        prelude[1]: Ident[52,53] value="q"
        declarations: Declaration[54,65] name="color" name[54,59] value[60,65]
          value: Ident[60,65] value="green"
      rules[2]: QualifiedRule[66,97] block[68,97]
        prelude[0]: Delim[66,67] value="."
        prelude[1]: Ident[67,68] value="s"
        declarations: Declaration[69,96] name="content" name[69,76] value[77,96]
          value: String[77,96] value="}}}}.y{color:red}" value[78,95]
    rules[1]: AtRule[98,125] name="media" name[99,104] block[110,125]
      prelude[0]: Whitespace[104,105] value=" "
      prelude[1]: Ident[105,110] value="print"
      rules: QualifiedRule[111,124] block[113,124]
        prelude[0]: Delim[111,112] value="."
        prelude[1]: Ident[112,113] value="x"
        declarations: Declaration[114,123] name="color" name[114,119] value[120,123]
          value: Ident[120,123] value="red"
    rules[2]: QualifiedRule[125,141] block[129,141]
      prelude[0]: Delim[125,126] value="."
      prelude[1]: Ident[126,129] value="sep"
      declarations: Declaration[130,140] name="color" name[130,135] value[136,140]
        value: Ident[136,140] value="blue"
    rules[3]: AtRule[141,170] name="media" name[142,147] block[153,170]
      prelude[0]: Whitespace[147,148] value=" "
      prelude[1]: Ident[148,153] value="print"
      rules: QualifiedRule[154,169] block[156,169]
        prelude[0]: Delim[154,155] value="."
        prelude[1]: Ident[155,156] value="q"
        declarations: Declaration[157,168] name="color" name[157,162] value[163,168]
          value: Ident[163,168] value="green"
  rules[1]: QualifiedRule[171,188] block[175,188]
    prelude[0]: Delim[171,172] value="."
    prelude[1]: Ident[172,175] value="app"
    declarations: Declaration[176,187] name="color" name[176,181] value[182,187]
      value: Ident[182,187] value="black"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  @media print {
    .x {
      color: red;
    }
    .q {
      color: green;
    }
    .s {
      content: "}}}}.y{color:red}";
    }
  }
  @media print {
    .x {
      color: red;
    }
  }
  .sep {
    color: blue;
  }
  @media print {
    .q {
      color: green;
    }
  }
}
.app {
  color: black;
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){@media print{.s{content:"}}}}.y{color:red}"}.x{color:red}}.sep{color:blue}@media print{.q{color:green}}}.app{color:#000}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){@media print{.x{color:red}.q{color:green}.s{content:"}}}}.y{color:red}"}}@media print{.x{color:red}}.sep{color:blue}@media print{.q{color:green}}}.app{color:black}
```
