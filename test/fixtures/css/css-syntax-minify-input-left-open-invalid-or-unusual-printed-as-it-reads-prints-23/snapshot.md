## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] left-curly-bracket[12,13] delim[13,14] ident[14,15] colon[15,16] colon[16,17] ident[17,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] delim[39,40] ident[40,41] colon[41,42] colon[42,43] ident[43,54] left-curly-bracket[54,55] ident[55,60] colon[60,61] ident[61,65] right-curly-bracket[65,66] right-curly-bracket[66,67] at-keyword[67,73|68,73] whitespace[73,74] ident[74,79] left-curly-bracket[79,80] delim[80,81] ident[81,82] colon[82,83] colon[83,84] ident[84,95] left-curly-bracket[95,96] ident[96,101] colon[101,102] ident[102,106] right-curly-bracket[106,107] delim[107,108] ident[108,109] colon[109,110] colon[110,111] ident[111,122] left-curly-bracket[122,123] ident[123,128] colon[128,129] ident[129,133] right-curly-bracket[133,134] right-curly-bracket[134,135] at-keyword[135,141|136,141] whitespace[141,142] ident[142,147] left-curly-bracket[147,148] delim[148,149] ident[149,150] colon[150,151] colon[151,152] ident[152,163] left-curly-bracket[163,164] ident[164,169] colon[169,170] ident[170,173] right-curly-bracket[173,174] delim[174,175] ident[175,176] colon[176,177] colon[177,178] ident[178,189] left-curly-bracket[189,190] ident[190,195] colon[195,196] ident[196,200] right-curly-bracket[200,201] right-curly-bracket[201,202] at-keyword[202,208|203,208] whitespace[208,209] ident[209,214] left-curly-bracket[214,215] delim[215,216] ident[216,217] colon[217,218] colon[218,219] ident[219,230] left-curly-bracket[230,231] ident[231,236] colon[236,237] ident[237,241] right-curly-bracket[241,242] delim[242,243] ident[243,244] colon[244,245] colon[245,246] ident[246,257] left-curly-bracket[257,258] ident[258,263] colon[263,264] ident[264,268] right-curly-bracket[268,269] right-curly-bracket[269,270] end=270
```

## parses: tree

```
Stylesheet[0,270]
  rules[0]: AtRule[0,67] name="media" name[1,6] block[12,67]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    rules[0]: QualifiedRule[13,39] block[28,39]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="a"
      prelude[2]: Colon[15,16] value=":"
      prelude[3]: Colon[16,17] value=":"
      prelude[4]: Ident[17,28] value="placeholder"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
    rules[1]: QualifiedRule[39,66] block[54,66]
      prelude[0]: Delim[39,40] value="."
      prelude[1]: Ident[40,41] value="b"
      prelude[2]: Colon[41,42] value=":"
      prelude[3]: Colon[42,43] value=":"
      prelude[4]: Ident[43,54] value="placeholder"
      declarations: Declaration[55,65] name="color" name[55,60] value[61,65]
        value: Ident[61,65] value="blue"
  rules[1]: AtRule[67,135] name="media" name[68,73] block[79,135]
    prelude[0]: Whitespace[73,74] value=" "
    prelude[1]: Ident[74,79] value="print"
    rules[0]: QualifiedRule[80,107] block[95,107]
      prelude[0]: Delim[80,81] value="."
      prelude[1]: Ident[81,82] value="a"
      prelude[2]: Colon[82,83] value=":"
      prelude[3]: Colon[83,84] value=":"
      prelude[4]: Ident[84,95] value="placeholder"
      declarations: Declaration[96,106] name="color" name[96,101] value[102,106]
        value: Ident[102,106] value="blue"
    rules[1]: QualifiedRule[107,134] block[122,134]
      prelude[0]: Delim[107,108] value="."
      prelude[1]: Ident[108,109] value="b"
      prelude[2]: Colon[109,110] value=":"
      prelude[3]: Colon[110,111] value=":"
      prelude[4]: Ident[111,122] value="placeholder"
      declarations: Declaration[123,133] name="color" name[123,128] value[129,133]
        value: Ident[129,133] value="blue"
  rules[2]: AtRule[135,202] name="media" name[136,141] block[147,202]
    prelude[0]: Whitespace[141,142] value=" "
    prelude[1]: Ident[142,147] value="print"
    rules[0]: QualifiedRule[148,174] block[163,174]
      prelude[0]: Delim[148,149] value="."
      prelude[1]: Ident[149,150] value="a"
      prelude[2]: Colon[150,151] value=":"
      prelude[3]: Colon[151,152] value=":"
      prelude[4]: Ident[152,163] value="placeholder"
      declarations: Declaration[164,173] name="color" name[164,169] value[170,173]
        value: Ident[170,173] value="red"
    rules[1]: QualifiedRule[174,201] block[189,201]
      prelude[0]: Delim[174,175] value="."
      prelude[1]: Ident[175,176] value="b"
      prelude[2]: Colon[176,177] value=":"
      prelude[3]: Colon[177,178] value=":"
      prelude[4]: Ident[178,189] value="placeholder"
      declarations: Declaration[190,200] name="color" name[190,195] value[196,200]
        value: Ident[196,200] value="blue"
  rules[3]: AtRule[202,270] name="media" name[203,208] block[214,270]
    prelude[0]: Whitespace[208,209] value=" "
    prelude[1]: Ident[209,214] value="print"
    rules[0]: QualifiedRule[215,242] block[230,242]
      prelude[0]: Delim[215,216] value="."
      prelude[1]: Ident[216,217] value="a"
      prelude[2]: Colon[217,218] value=":"
      prelude[3]: Colon[218,219] value=":"
      prelude[4]: Ident[219,230] value="placeholder"
      declarations: Declaration[231,241] name="color" name[231,236] value[237,241]
        value: Ident[237,241] value="blue"
    rules[1]: QualifiedRule[242,269] block[257,269]
      prelude[0]: Delim[242,243] value="."
      prelude[1]: Ident[243,244] value="b"
      prelude[2]: Colon[244,245] value=":"
      prelude[3]: Colon[245,246] value=":"
      prelude[4]: Ident[246,257] value="placeholder"
      declarations: Declaration[258,268] name="color" name[258,263] value[264,268]
        value: Ident[264,268] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media print {
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: blue;
  }
}
@media print {
  .a::placeholder {
    color: blue;
  }
  .b::placeholder {
    color: blue;
  }
}
@media print {
  .a::placeholder {
    color: red;
  }
  .b::placeholder {
    color: blue;
  }
}
@media print {
  .a::placeholder {
    color: blue;
  }
  .b::placeholder {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print{.a::placeholder{color:red}.a::placeholder,.b::placeholder{color:blue}}
```

## prints {"environment":{"browsers":["chrome 60"]},"mergeDistantRules":true,"mode":"minify"}: code

```
@media print{.a::placeholder,.b::placeholder{color:blue}.a::placeholder{color:red}.a::placeholder,.b::placeholder{color:blue}}
```

## prints {"mode":"copy"}: code

```
@media print{.a::placeholder{color:red}.b::placeholder{color:blue}}@media print{.a::placeholder{color:blue}.b::placeholder{color:blue}}@media print{.a::placeholder{color:red}.b::placeholder{color:blue}}@media print{.a::placeholder{color:blue}.b::placeholder{color:blue}}
```
