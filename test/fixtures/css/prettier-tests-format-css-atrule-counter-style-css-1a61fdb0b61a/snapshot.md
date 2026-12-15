## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,32] ident[32,38] colon[38,39] whitespace[39,40] ident[40,46] semicolon[46,47] whitespace[47,52] ident[52,59] colon[59,60] whitespace[60,61] string[61,69|62,68] semicolon[69,70] whitespace[70,75] ident[75,81] colon[81,82] whitespace[82,83] string[83,86|84,85] semicolon[86,87] whitespace[87,88] right-curly-bracket[88,89] whitespace[89,90] at-keyword[90,104|91,104] whitespace[104,105] ident[105,115] whitespace[115,116] left-curly-bracket[116,117] whitespace[117,118] ident[118,124] colon[124,125] whitespace[125,126] ident[126,132] semicolon[132,133] whitespace[133,134] ident[134,141] colon[141,142] whitespace[142,143] string[143,151|144,150] semicolon[151,152] whitespace[152,153] ident[153,159] colon[159,160] whitespace[160,161] string[161,164|162,163] semicolon[164,165] whitespace[165,166] right-curly-bracket[166,167] whitespace[167,168] at-keyword[168,182|169,182] whitespace[182,183] ident[183,193] left-curly-bracket[193,194] whitespace[194,199] ident[199,205] colon[205,206] whitespace[206,207] ident[207,213] semicolon[213,214] whitespace[214,219] ident[219,226] colon[226,227] whitespace[227,228] string[228,236|229,235] semicolon[236,237] whitespace[237,242] ident[242,248] colon[248,249] whitespace[249,250] string[250,253|251,252] semicolon[253,254] whitespace[254,255] right-curly-bracket[255,256] whitespace[256,257] at-keyword[257,271|258,271] whitespace[271,273] ident[273,283] whitespace[283,285] left-curly-bracket[285,286] whitespace[286,291] ident[291,297] colon[297,298] whitespace[298,299] ident[299,305] semicolon[305,306] whitespace[306,311] ident[311,318] colon[318,319] whitespace[319,320] string[320,328|321,327] semicolon[328,329] whitespace[329,334] ident[334,340] colon[340,341] whitespace[341,342] string[342,345|343,344] semicolon[345,346] whitespace[346,347] right-curly-bracket[347,348] whitespace[348,349] at-keyword[349,363|350,363] whitespace[363,364] ident[364,374] whitespace[374,375] left-curly-bracket[375,376] whitespace[376,377] ident[377,383] whitespace[383,384] colon[384,385] whitespace[385,386] ident[386,392] whitespace[392,393] semicolon[393,394] whitespace[394,395] ident[395,402] whitespace[402,403] colon[403,404] whitespace[404,405] string[405,413|406,412] whitespace[413,414] semicolon[414,415] whitespace[415,416] ident[416,422] whitespace[422,423] colon[423,424] whitespace[424,425] string[425,428|426,427] whitespace[428,429] semicolon[429,430] whitespace[430,431] right-curly-bracket[431,432] whitespace[432,434] at-keyword[434,448|435,448] whitespace[448,450] ident[450,460] whitespace[460,462] left-curly-bracket[462,463] whitespace[463,465] ident[465,471] whitespace[471,473] colon[473,474] whitespace[474,476] ident[476,482] whitespace[482,484] semicolon[484,485] whitespace[485,487] ident[487,494] whitespace[494,497] colon[497,498] whitespace[498,500] string[500,508|501,507] whitespace[508,510] semicolon[510,511] whitespace[511,513] ident[513,519] whitespace[519,521] colon[521,522] whitespace[522,524] string[524,527|525,526] whitespace[527,529] semicolon[529,530] whitespace[530,532] right-curly-bracket[532,533] whitespace[533,534] end=534
```

## parses: tree

```
Stylesheet[0,534]
  rules[0]: AtRule[0,89] name="counter-style" name[1,14] block[26,89]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,25] value="identifier"
    prelude[2]: Whitespace[25,26] value=" "
    declarations[0]: Declaration[32,46] name="system" name[32,38] value[40,46]
      value: Ident[40,46] value="cyclic"
    declarations[1]: Declaration[52,69] name="symbols" name[52,59] value[61,69]
      value: String[61,69] value="👍" value[62,68]
    declarations[2]: Declaration[75,86] name="suffix" name[75,81] value[83,86]
      value: String[83,86] value=" " value[84,85]
  rules[1]: AtRule[90,167] name="counter-style" name[91,104] block[116,167]
    prelude[0]: Whitespace[104,105] value=" "
    prelude[1]: Ident[105,115] value="identifier"
    prelude[2]: Whitespace[115,116] value=" "
    declarations[0]: Declaration[118,132] name="system" name[118,124] value[126,132]
      value: Ident[126,132] value="cyclic"
    declarations[1]: Declaration[134,151] name="symbols" name[134,141] value[143,151]
      value: String[143,151] value="👍" value[144,150]
    declarations[2]: Declaration[153,164] name="suffix" name[153,159] value[161,164]
      value: String[161,164] value=" " value[162,163]
  rules[2]: AtRule[168,256] name="counter-style" name[169,182] block[193,256]
    prelude[0]: Whitespace[182,183] value=" "
    prelude[1]: Ident[183,193] value="identifier"
    declarations[0]: Declaration[199,213] name="system" name[199,205] value[207,213]
      value: Ident[207,213] value="cyclic"
    declarations[1]: Declaration[219,236] name="symbols" name[219,226] value[228,236]
      value: String[228,236] value="👍" value[229,235]
    declarations[2]: Declaration[242,253] name="suffix" name[242,248] value[250,253]
      value: String[250,253] value=" " value[251,252]
  rules[3]: AtRule[257,348] name="counter-style" name[258,271] block[285,348]
    prelude[0]: Whitespace[271,273] value="  "
    prelude[1]: Ident[273,283] value="identifier"
    prelude[2]: Whitespace[283,285] value="  "
    declarations[0]: Declaration[291,305] name="system" name[291,297] value[299,305]
      value: Ident[299,305] value="cyclic"
    declarations[1]: Declaration[311,328] name="symbols" name[311,318] value[320,328]
      value: String[320,328] value="👍" value[321,327]
    declarations[2]: Declaration[334,345] name="suffix" name[334,340] value[342,345]
      value: String[342,345] value=" " value[343,344]
  rules[4]: AtRule[349,432] name="counter-style" name[350,363] block[375,432]
    prelude[0]: Whitespace[363,364] value="\n"
    prelude[1]: Ident[364,374] value="identifier"
    prelude[2]: Whitespace[374,375] value="\n"
    declarations[0]: Declaration[377,393] name="system" name[377,383] value[386,392]
      value: Ident[386,392] value="cyclic"
    declarations[1]: Declaration[395,414] name="symbols" name[395,402] value[405,413]
      value: String[405,413] value="👍" value[406,412]
    declarations[2]: Declaration[416,429] name="suffix" name[416,422] value[425,428]
      value: String[425,428] value=" " value[426,427]
  rules[5]: AtRule[434,533] name="counter-style" name[435,448] block[462,533]
    prelude[0]: Whitespace[448,450] value="\n\n"
    prelude[1]: Ident[450,460] value="identifier"
    prelude[2]: Whitespace[460,462] value="\n\n"
    declarations[0]: Declaration[465,484] name="system" name[465,471] value[476,482]
      value: Ident[476,482] value="cyclic"
    declarations[1]: Declaration[487,510] name="symbols" name[487,494] value[500,508]
      value: String[500,508] value="👍" value[501,507]
    declarations[2]: Declaration[513,529] name="suffix" name[513,519] value[524,527]
      value: String[524,527] value=" " value[525,526]
```

## prints {"mode":"beautify"}: code

```
@counter-style identifier {
  system: cyclic;
  symbols: "\1F44D";
  suffix: " ";
}
@counter-style identifier {
  system: cyclic;
  symbols: "\1F44D";
  suffix: " ";
}
@counter-style identifier {
  system: cyclic;
  symbols: "\1F44D";
  suffix: " ";
}
@counter-style identifier {
  system: cyclic;
  symbols: "\1F44D";
  suffix: " ";
}
@counter-style identifier {
  system: cyclic;
  symbols: "\1F44D";
  suffix: " ";
}

@counter-style identifier {
  system: cyclic;

  symbols: "\1F44D";

  suffix: " ";
}

```

## prints {"mode":"minify"}: code

```
@counter-style identifier{system:cyclic;symbols:"\1F44D";suffix:" "}@counter-style identifier{system:cyclic;symbols:"\1F44D";suffix:" "}@counter-style identifier{system:cyclic;symbols:"\1F44D";suffix:" "}@counter-style identifier{system:cyclic;symbols:"\1F44D";suffix:" "}@counter-style identifier{system:cyclic;symbols:"\1F44D";suffix:" "}@counter-style identifier{system:cyclic;symbols:"\1F44D";suffix:" "}
```

## prints {"mode":"copy"}: code

```
@counter-style identifier {
    system: cyclic;
    symbols: "\1F44D";
    suffix: " ";
}
@counter-style identifier {
system: cyclic;
symbols: "\1F44D";
suffix: " ";
}
@counter-style identifier{
    system: cyclic;
    symbols: "\1F44D";
    suffix: " ";
}
@counter-style  identifier  {
    system: cyclic;
    symbols: "\1F44D";
    suffix: " ";
}
@counter-style
identifier
{
system
:
cyclic
;
symbols
:
"\1F44D"
;
suffix
:
" "
;
}

@counter-style

identifier

{

system

:

cyclic

;

symbols


:

"\1F44D"

;

suffix

:

" "

;

}

```
