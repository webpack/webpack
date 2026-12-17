## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,18|12,17] ident[18,25] whitespace[25,26] number[26,34]number whitespace[34,35] number[35,43]number whitespace[43,44] number[44,52]number right-parenthesis[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,56] delim[56,57] ident[57,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,66] colon[66,67] whitespace[67,68] function[68,72|68,71] ident[72,76] whitespace[76,77] function[77,83|77,82] ident[83,90] whitespace[90,91] number[91,99]number whitespace[99,100] number[100,108]number whitespace[108,109] number[109,117]number right-parenthesis[117,118] whitespace[118,119] ident[119,120] whitespace[120,121] ident[121,122] whitespace[122,123] ident[123,124] right-parenthesis[124,125] whitespace[125,126] right-curly-bracket[126,127] whitespace[127,128] delim[128,129] ident[129,130] whitespace[130,131] left-curly-bracket[131,132] whitespace[132,133] ident[133,138] colon[138,139] whitespace[139,140] function[140,150|140,149] ident[150,152] whitespace[152,153] ident[153,158] comma[158,159] whitespace[159,160] function[160,170|160,169] ident[170,172] whitespace[172,173] ident[173,178] comma[178,179] whitespace[179,180] function[180,184|180,183] number[184,189]number whitespace[189,190] number[190,195]number whitespace[195,196] number[196,201]number right-parenthesis[201,202] whitespace[202,203] percentage[203,208|203,207]number comma[208,209] whitespace[209,210] function[210,214|210,213] number[214,218]number whitespace[218,219] number[219,224]number whitespace[224,225] number[225,230]number right-parenthesis[230,231] right-parenthesis[231,232] whitespace[232,233] percentage[233,238|233,237]number comma[238,239] whitespace[239,240] function[240,246|240,245] ident[246,253] whitespace[253,254] number[254,262]number whitespace[262,263] number[263,271]number whitespace[271,272] number[272,280]number right-parenthesis[280,281] right-parenthesis[281,282] whitespace[282,283] right-curly-bracket[283,284] whitespace[284,285] delim[285,286] ident[286,287] whitespace[287,288] left-curly-bracket[288,289] whitespace[289,290] ident[290,295] colon[295,296] whitespace[296,297] function[297,307|297,306] ident[307,309] whitespace[309,310] ident[310,317] comma[317,318] whitespace[318,319] ident[319,324] comma[324,325] whitespace[325,326] ident[326,331] right-parenthesis[331,332] whitespace[332,333] right-curly-bracket[333,334] whitespace[334,335] delim[335,336] ident[336,337] whitespace[337,338] left-curly-bracket[338,339] whitespace[339,340] ident[340,345] colon[345,346] whitespace[346,347] function[347,353|347,352] ident[353,360] whitespace[360,361] number[361,365]number whitespace[365,366] number[366,370]number whitespace[370,371] number[371,375]number right-parenthesis[375,376] whitespace[376,377] right-curly-bracket[377,378] whitespace[378,379] delim[379,380] ident[380,381] whitespace[381,382] left-curly-bracket[382,383] whitespace[383,384] ident[384,389] colon[389,390] whitespace[390,391] function[391,401|391,400] ident[401,403] whitespace[403,404] ident[404,411] comma[411,412] whitespace[412,413] function[413,419|413,418] ident[419,430] whitespace[430,431] number[431,433]integer whitespace[433,434] number[434,436]integer whitespace[436,437] number[437,439]integer right-parenthesis[439,440] comma[440,441] whitespace[441,442] ident[442,447] right-parenthesis[447,448] whitespace[448,449] right-curly-bracket[449,450] whitespace[450,451] end=451
```

## parses: tree

```
Stylesheet[0,451]
  rules[0]: QualifiedRule[0,55] block[3,55]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,54] name="color" name[5,10] value[12,53]
      value: Function[12,53] name="color" name[12,17]
        value[0]: Ident[18,25] value="rec2020"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Number[26,34] value=0.249262 value[26,34]
        value[3]: Whitespace[34,35] value=" "
        value[4]: Number[35,43] value=0.192104 value[35,43]
        value[5]: Whitespace[43,44] value=" "
        value[6]: Number[44,52] value=0.358779 value[44,52]
  rules[1]: QualifiedRule[56,127] block[59,127]
    prelude[0]: Delim[56,57] value="."
    prelude[1]: Ident[57,58] value="b"
    prelude[2]: Whitespace[58,59] value=" "
    declarations: Declaration[61,126] name="color" name[61,66] value[68,125]
      value: Function[68,125] name="hwb" name[68,71]
        value[0]: Ident[72,76] value="from"
        value[1]: Whitespace[76,77] value=" "
        value[2]: Function[77,118] name="color" name[77,82]
          value[0]: Ident[83,90] value="rec2020"
          value[1]: Whitespace[90,91] value=" "
          value[2]: Number[91,99] value=0.657104 value[91,99]
          value[3]: Whitespace[99,100] value=" "
          value[4]: Number[100,108] value=0.414914 value[100,108]
          value[5]: Whitespace[108,109] value=" "
          value[6]: Number[109,117] value=0.480034 value[109,117]
        value[3]: Whitespace[118,119] value=" "
        value[4]: Ident[119,120] value="h"
        value[5]: Whitespace[120,121] value=" "
        value[6]: Ident[121,122] value="w"
        value[7]: Whitespace[122,123] value=" "
        value[8]: Ident[123,124] value="b"
  rules[2]: QualifiedRule[128,284] block[131,284]
    prelude[0]: Delim[128,129] value="."
    prelude[1]: Ident[129,130] value="c"
    prelude[2]: Whitespace[130,131] value=" "
    declarations: Declaration[133,283] name="color" name[133,138] value[140,282]
      value: Function[140,282] name="color-mix" name[140,149]
        value[0]: Ident[150,152] value="in"
        value[1]: Whitespace[152,153] value=" "
        value[2]: Ident[153,158] value="oklch"
        value[3]: Comma[158,159] value=","
        value[4]: Whitespace[159,160] value=" "
        value[5]: Function[160,232] name="color-mix" name[160,169]
          value[0]: Ident[170,172] value="in"
          value[1]: Whitespace[172,173] value=" "
          value[2]: Ident[173,178] value="oklab"
          value[3]: Comma[178,179] value=","
          value[4]: Whitespace[179,180] value=" "
          value[5]: Function[180,202] name="rgb" name[180,183]
            value[0]: Number[184,189] value=126.9 value[184,189]
            value[1]: Whitespace[189,190] value=" "
            value[2]: Number[190,195] value=184.4 value[190,195]
            value[3]: Whitespace[195,196] value=" "
            value[4]: Number[196,201] value=161.5 value[196,201]
          value[6]: Whitespace[202,203] value=" "
          value[7]: Percentage[203,208] value=97.2 value[203,207]
          value[8]: Comma[208,209] value=","
          value[9]: Whitespace[209,210] value=" "
          value[10]: Function[210,231] name="rgb" name[210,213]
            value[0]: Number[214,218] value=71.9 value[214,218]
            value[1]: Whitespace[218,219] value=" "
            value[2]: Number[219,224] value=117.8 value[219,224]
            value[3]: Whitespace[224,225] value=" "
            value[4]: Number[225,230] value=185.1 value[225,230]
        value[6]: Whitespace[232,233] value=" "
        value[7]: Percentage[233,238] value=19.9 value[233,237]
        value[8]: Comma[238,239] value=","
        value[9]: Whitespace[239,240] value=" "
        value[10]: Function[240,281] name="color" name[240,245]
          value[0]: Ident[246,253] value="rec2020"
          value[1]: Whitespace[253,254] value=" "
          value[2]: Number[254,262] value=0.323538 value[254,262]
          value[3]: Whitespace[262,263] value=" "
          value[4]: Number[263,271] value=0.33074 value[263,271]
          value[5]: Whitespace[271,272] value=" "
          value[6]: Number[272,280] value=0.476377 value[272,280]
  rules[3]: QualifiedRule[285,334] block[288,334]
    prelude[0]: Delim[285,286] value="."
    prelude[1]: Ident[286,287] value="d"
    prelude[2]: Whitespace[287,288] value=" "
    declarations: Declaration[290,333] name="color" name[290,295] value[297,332]
      value: Function[297,332] name="color-mix" name[297,306]
        value[0]: Ident[307,309] value="in"
        value[1]: Whitespace[309,310] value=" "
        value[2]: Ident[310,317] value="rec2020"
        value[3]: Comma[317,318] value=","
        value[4]: Whitespace[318,319] value=" "
        value[5]: Ident[319,324] value="black"
        value[6]: Comma[324,325] value=","
        value[7]: Whitespace[325,326] value=" "
        value[8]: Ident[326,331] value="white"
  rules[4]: QualifiedRule[335,378] block[338,378]
    prelude[0]: Delim[335,336] value="."
    prelude[1]: Ident[336,337] value="e"
    prelude[2]: Whitespace[337,338] value=" "
    declarations: Declaration[340,377] name="color" name[340,345] value[347,376]
      value: Function[347,376] name="color" name[347,352]
        value[0]: Ident[353,360] value="rec2020"
        value[1]: Whitespace[360,361] value=" "
        value[2]: Number[361,365] value=-0.5 value[361,365]
        value[3]: Whitespace[365,366] value=" "
        value[4]: Number[366,370] value=-0.5 value[366,370]
        value[5]: Whitespace[370,371] value=" "
        value[6]: Number[371,375] value=-0.5 value[371,375]
  rules[5]: QualifiedRule[379,450] block[382,450]
    prelude[0]: Delim[379,380] value="."
    prelude[1]: Ident[380,381] value="f"
    prelude[2]: Whitespace[381,382] value=" "
    declarations: Declaration[384,449] name="color" name[384,389] value[391,448]
      value: Function[391,448] name="color-mix" name[391,400]
        value[0]: Ident[401,403] value="in"
        value[1]: Whitespace[403,404] value=" "
        value[2]: Ident[404,411] value="rec2020"
        value[3]: Comma[411,412] value=","
        value[4]: Whitespace[412,413] value=" "
        value[5]: Function[413,440] name="color" name[413,418]
          value[0]: Ident[419,430] value="srgb-linear"
          value[1]: Whitespace[430,431] value=" "
          value[2]: Number[431,433] value=-1 integer value[431,433]
          value[3]: Whitespace[433,434] value=" "
          value[4]: Number[434,436] value=-1 integer value[434,436]
          value[5]: Whitespace[436,437] value=" "
          value[6]: Number[437,439] value=-1 integer value[437,439]
        value[6]: Comma[440,441] value=","
        value[7]: Whitespace[441,442] value=" "
        value[8]: Ident[442,447] value="black"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: color(rec2020 0.249262 0.192104 0.358779);
}
.b {
  color: hwb(from color(rec2020 0.657104 0.414914 0.480034) h w b);
}
.c {
  color: color-mix(
    in oklch,
    color-mix(in oklab, rgb(126.9 184.4 161.5) 97.2%, rgb(71.9 117.8 185.1))
      19.9%,
    color(rec2020 0.323538 0.33074 0.476377)
  );
}
.d {
  color: color-mix(in rec2020, black, white);
}
.e {
  color: color(rec2020 -0.5 -0.5 -0.5);
}
.f {
  color: color-mix(in rec2020, color(srgb-linear -1 -1 -1), black);
}

```

## prints {"mode":"minify"}: code

```
.a{color:color(rec2020 .249262 .192104 .358779)}.b{color:hwb(from color(rec2020 .657104 .414914 .480034) h w b)}.c{color:color-mix(in oklch,color-mix(in oklab,rgb(126.9 184.4 161.5) 97.2%,rgb(71.9 117.8 185.1)) 19.9%,color(rec2020 .323538 .33074 .476377))}.d{color:color-mix(in rec2020,#000,#fff)}.e{color:color(rec2020 -.5 -.5 -.5)}.f{color:color-mix(in rec2020,color(srgb-linear -1 -1 -1),#000)}
```

## prints {"mode":"minify","convertApproximateColors":true}: code

```
.a{color:color(rec2020 .249262 .192104 .358779)}.b{color:hwb(from color(rec2020 .657104 .414914 .480034) h w b)}.c{color:color-mix(in oklch,color-mix(in oklab,rgb(126.9 184.4 161.5) 97.2%,rgb(71.9 117.8 185.1)) 19.9%,color(rec2020 .323538 .33074 .476377))}.d{color:color-mix(in rec2020,#000,#fff)}.e{color:color(rec2020 -.5 -.5 -.5)}.f{color:color-mix(in rec2020,color(srgb-linear -1 -1 -1),#000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 90"]}}: code

```
.a{color:#3a2356;color:color(rec2020 .249262 .192104 .358779)}.b{color:#bf5574;color:hwb(from color(rec2020 .657104 .414914 .480034) h w b)}.c{color:color-mix(in oklch,color-mix(in oklab,rgb(126.9 184.4 161.5) 97.2%,rgb(71.9 117.8 185.1)) 19.9%,color(rec2020 .323538 .33074 .476377))}.d{color:#787878;color:color-mix(in rec2020,#000,#fff)}.e{color:#000;color:color(rec2020 -.5 -.5 -.5)}.f{color:#000;color:color-mix(in rec2020,color(srgb-linear -1 -1 -1),#000)}
```

## prints {"mode":"copy"}: code

```
.a { color: color(rec2020 0.249262 0.192104 0.358779) }
.b { color: hwb(from color(rec2020 0.657104 0.414914 0.480034) h w b) }
.c { color: color-mix(in oklch, color-mix(in oklab, rgb(126.9 184.4 161.5) 97.2%, rgb(71.9 117.8 185.1)) 19.9%, color(rec2020 0.323538 0.330740 0.476377)) }
.d { color: color-mix(in rec2020, black, white) }
.e { color: color(rec2020 -0.5 -0.5 -0.5) }
.f { color: color-mix(in rec2020, color(srgb-linear -1 -1 -1), black) }

```
