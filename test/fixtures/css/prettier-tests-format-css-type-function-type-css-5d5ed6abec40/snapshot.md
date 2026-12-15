## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,21] colon[21,22] whitespace[22,23] function[23,28|23,27] ident[28,30] whitespace[30,31] function[31,36|31,35] delim[36,37] ident[37,43] delim[43,44] delim[44,45] right-parenthesis[45,46] right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,52] ident[52,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,60] ident[60,70] colon[70,71] whitespace[71,72] function[72,77|72,76] ident[77,79] whitespace[79,80] function[80,85|80,84] delim[85,86] ident[86,91] delim[91,92] delim[92,93] right-parenthesis[93,94] right-parenthesis[94,95] semicolon[95,96] whitespace[96,97] right-curly-bracket[97,98] whitespace[98,100] ident[100,103] whitespace[103,104] left-curly-bracket[104,105] whitespace[105,108] ident[108,118] colon[118,119] whitespace[119,120] function[120,125|120,124] ident[125,127] whitespace[127,128] function[128,133|128,132] delim[133,134] ident[134,139] delim[139,140] delim[140,141] right-parenthesis[141,142] right-parenthesis[142,143] semicolon[143,144] whitespace[144,145] right-curly-bracket[145,146] whitespace[146,148] ident[148,151] whitespace[151,152] left-curly-bracket[152,153] whitespace[153,156] ident[156,162] colon[162,163] whitespace[163,164] function[164,169|164,168] ident[169,180] whitespace[180,181] function[181,186|181,185] delim[186,187] ident[187,197] delim[197,198] whitespace[198,199] delim[199,200] whitespace[200,201] delim[201,202] ident[202,208] delim[208,209] whitespace[209,210] delim[210,211] whitespace[211,212] ident[212,216] right-parenthesis[216,217] right-parenthesis[217,218] semicolon[218,219] whitespace[219,220] right-curly-bracket[220,221] whitespace[221,223] ident[223,226] whitespace[226,227] left-curly-bracket[227,228] whitespace[228,231] ident[231,237] colon[237,238] whitespace[238,239] function[239,244|239,243] ident[244,255] whitespace[255,256] function[256,261|256,260] delim[261,262] ident[262,272] delim[272,273] delim[273,274] whitespace[274,275] delim[275,276] whitespace[276,277] delim[277,278] ident[278,284] delim[284,285] delim[285,286] whitespace[286,287] delim[287,288] whitespace[288,289] ident[289,293] right-parenthesis[293,294] right-parenthesis[294,295] semicolon[295,296] whitespace[296,297] right-curly-bracket[297,298] whitespace[298,300] ident[300,303] whitespace[303,304] left-curly-bracket[304,305] whitespace[305,308] ident[308,320] colon[320,321] whitespace[321,322] function[322,327|322,326] ident[327,334] whitespace[334,335] function[335,340|335,339] delim[340,341] right-parenthesis[341,342] right-parenthesis[342,343] semicolon[343,344] whitespace[344,345] right-curly-bracket[345,346] whitespace[346,347] end=347
```

## parses: tree

```
Stylesheet[0,347]
  rules[0]: QualifiedRule[0,50] block[4,50]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[8,47] name="border-radius" name[8,21] value[23,47]
      value: Function[23,47] name="attr" name[23,27]
        value[0]: Ident[28,30] value="br"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Function[31,46] name="type" name[31,35]
          value[0]: Delim[36,37] value="<"
          value[1]: Ident[37,43] value="length"
          value[2]: Delim[43,44] value=">"
          value[3]: Delim[44,45] value="+"
  rules[1]: QualifiedRule[52,98] block[56,98]
    prelude[0]: Ident[52,55] value="div"
    prelude[1]: Whitespace[55,56] value=" "
    declarations: Declaration[60,95] name="background" name[60,70] value[72,95]
      value: Function[72,95] name="attr" name[72,76]
        value[0]: Ident[77,79] value="bg"
        value[1]: Whitespace[79,80] value=" "
        value[2]: Function[80,94] name="type" name[80,84]
          value[0]: Delim[85,86] value="<"
          value[1]: Ident[86,91] value="color"
          value[2]: Delim[91,92] value=">"
          value[3]: Delim[92,93] value="+"
  rules[2]: QualifiedRule[100,146] block[104,146]
    prelude[0]: Ident[100,103] value="div"
    prelude[1]: Whitespace[103,104] value=" "
    declarations: Declaration[108,143] name="background" name[108,118] value[120,143]
      value: Function[120,143] name="attr" name[120,124]
        value[0]: Ident[125,127] value="bg"
        value[1]: Whitespace[127,128] value=" "
        value[2]: Function[128,142] name="type" name[128,132]
          value[0]: Delim[133,134] value="<"
          value[1]: Ident[134,139] value="color"
          value[2]: Delim[139,140] value=">"
          value[3]: Delim[140,141] value="#"
  rules[3]: QualifiedRule[148,221] block[152,221]
    prelude[0]: Ident[148,151] value="div"
    prelude[1]: Whitespace[151,152] value=" "
    declarations: Declaration[156,218] name="margin" name[156,162] value[164,218]
      value: Function[164,218] name="attr" name[164,168]
        value[0]: Ident[169,180] value="data-margin"
        value[1]: Whitespace[180,181] value=" "
        value[2]: Function[181,217] name="type" name[181,185]
          value[0]: Delim[186,187] value="<"
          value[1]: Ident[187,197] value="percentage"
          value[2]: Delim[197,198] value=">"
          value[3]: Whitespace[198,199] value=" "
          value[4]: Delim[199,200] value="|"
          value[5]: Whitespace[200,201] value=" "
          value[6]: Delim[201,202] value="<"
          value[7]: Ident[202,208] value="number"
          value[8]: Delim[208,209] value=">"
          value[9]: Whitespace[209,210] value=" "
          value[10]: Delim[210,211] value="|"
          value[11]: Whitespace[211,212] value=" "
          value[12]: Ident[212,216] value="auto"
  rules[4]: QualifiedRule[223,298] block[227,298]
    prelude[0]: Ident[223,226] value="div"
    prelude[1]: Whitespace[226,227] value=" "
    declarations: Declaration[231,295] name="margin" name[231,237] value[239,295]
      value: Function[239,295] name="attr" name[239,243]
        value[0]: Ident[244,255] value="data-margin"
        value[1]: Whitespace[255,256] value=" "
        value[2]: Function[256,294] name="type" name[256,260]
          value[0]: Delim[261,262] value="<"
          value[1]: Ident[262,272] value="percentage"
          value[2]: Delim[272,273] value=">"
          value[3]: Delim[273,274] value="+"
          value[4]: Whitespace[274,275] value=" "
          value[5]: Delim[275,276] value="|"
          value[6]: Whitespace[276,277] value=" "
          value[7]: Delim[277,278] value="<"
          value[8]: Ident[278,284] value="number"
          value[9]: Delim[284,285] value=">"
          value[10]: Delim[285,286] value="+"
          value[11]: Whitespace[286,287] value=" "
          value[12]: Delim[287,288] value="|"
          value[13]: Whitespace[288,289] value=" "
          value[14]: Ident[289,293] value="auto"
  rules[5]: QualifiedRule[300,346] block[304,346]
    prelude[0]: Ident[300,303] value="div"
    prelude[1]: Whitespace[303,304] value=" "
    declarations: Declaration[308,343] name="aspect-ratio" name[308,320] value[322,343]
      value: Function[322,343] name="attr" name[322,326]
        value[0]: Ident[327,334] value="data-ar"
        value[1]: Whitespace[334,335] value=" "
        value[2]: Function[335,342] name="type" name[335,339]
          value: Delim[340,341] value="*"
```

## prints {"mode":"beautify"}: code

```
div {
  border-radius: attr(br type(<length>+));
}
div {
  background: attr(bg type(<color>+));
}
div {
  background: attr(bg type(<color>#));
}
div {
  margin: attr(data-margin type(<percentage> | <number> | auto));
}
div {
  margin: attr(data-margin type(<percentage>+ | <number>+ | auto));
}
div {
  aspect-ratio: attr(data-ar type(*));
}
```

## prints {"mode":"minify"}: code

```
div{background:attr(bg type(<color>+));border-radius:attr(br type(<length>+))}div{background:attr(bg type(<color>#));margin:attr(data-margin type(<percentage> | <number> | auto))}div{aspect-ratio:attr(data-ar type(*));margin:attr(data-margin type(<percentage>+ | <number>+ | auto))}
```

## prints {"mode":"copy"}: code

```
div {
  border-radius: attr(br type(<length>+));
}

div {
  background: attr(bg type(<color>+));
}

div {
  background: attr(bg type(<color>#));
}

div {
  margin: attr(data-margin type(<percentage> | <number> | auto));
}

div {
  margin: attr(data-margin type(<percentage>+ | <number>+ | auto));
}

div {
  aspect-ratio: attr(data-ar type(*));
}

```
