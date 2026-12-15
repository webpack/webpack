## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] function[19,23|19,22] number[23,29]number whitespace[29,30] percentage[30,35|30,34]number whitespace[35,36] percentage[36,42|36,41]number right-parenthesis[42,43] whitespace[43,44] function[44,49|44,48] ident[49,50] whitespace[50,51] delim[51,52] whitespace[52,53] number[53,56]number right-parenthesis[56,57] whitespace[57,58] ident[58,59] whitespace[59,60] function[60,65|60,64] ident[65,66] whitespace[66,67] delim[67,68] whitespace[68,69] number[69,71]integer right-parenthesis[71,72] right-parenthesis[72,73] right-curly-bracket[73,74] whitespace[74,75] ident[75,76] left-curly-bracket[76,77] ident[77,82] colon[82,83] function[83,89|83,88] ident[89,93] whitespace[93,94] hash[94,101|95,101] whitespace[101,102] function[102,107|102,106] ident[107,108] whitespace[108,109] delim[109,110] whitespace[110,111] number[111,114]number right-parenthesis[114,115] whitespace[115,116] ident[116,117] whitespace[117,118] function[118,123|118,122] ident[123,124] whitespace[124,125] delim[125,126] whitespace[126,127] number[127,129]integer right-parenthesis[129,130] right-parenthesis[130,131] right-curly-bracket[131,132] whitespace[132,133] ident[133,134] left-curly-bracket[134,135] ident[135,140] colon[140,141] function[141,147|141,146] ident[147,151] whitespace[151,152] function[152,156|152,155] number[156,162]number whitespace[162,163] percentage[163,168|163,167]number whitespace[168,169] percentage[169,175|169,174]number right-parenthesis[175,176] whitespace[176,177] function[177,182|177,181] ident[182,183] whitespace[183,184] delim[184,185] whitespace[185,186] number[186,189]number right-parenthesis[189,190] whitespace[190,191] ident[191,192] whitespace[192,193] number[193,195]integer right-parenthesis[195,196] right-curly-bracket[196,197] whitespace[197,198] end=198
```

## parses: tree

```
Stylesheet[0,198]
  rules[0]: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,73] name="color" name[2,7] value[8,73]
      value: Function[8,73] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Function[19,43] name="hsl" name[19,22]
          value[0]: Number[23,29] value=299.61 value[23,29]
          value[1]: Whitespace[29,30] value=" "
          value[2]: Percentage[30,35] value=9.16 value[30,34]
          value[3]: Whitespace[35,36] value=" "
          value[4]: Percentage[36,42] value=89.28 value[36,41]
        value[3]: Whitespace[43,44] value=" "
        value[4]: Function[44,57] name="calc" name[44,48]
          value[0]: Ident[49,50] value="l"
          value[1]: Whitespace[50,51] value=" "
          value[2]: Delim[51,52] value="*"
          value[3]: Whitespace[52,53] value=" "
          value[4]: Number[53,56] value=0.95 value[53,56]
        value[5]: Whitespace[57,58] value=" "
        value[6]: Ident[58,59] value="c"
        value[7]: Whitespace[59,60] value=" "
        value[8]: Function[60,72] name="calc" name[60,64]
          value[0]: Ident[65,66] value="h"
          value[1]: Whitespace[66,67] value=" "
          value[2]: Delim[67,68] value="-"
          value[3]: Whitespace[68,69] value=" "
          value[4]: Number[69,71] value=30 integer value[69,71]
  rules[1]: QualifiedRule[75,132] block[76,132]
    prelude: Ident[75,76] value="b"
    declarations: Declaration[77,131] name="color" name[77,82] value[83,131]
      value: Function[83,131] name="oklch" name[83,88]
        value[0]: Ident[89,93] value="from"
        value[1]: Whitespace[93,94] value=" "
        value[2]: Hash[94,101] value="808080" name[95,101]
        value[3]: Whitespace[101,102] value=" "
        value[4]: Function[102,115] name="calc" name[102,106]
          value[0]: Ident[107,108] value="l"
          value[1]: Whitespace[108,109] value=" "
          value[2]: Delim[109,110] value="*"
          value[3]: Whitespace[110,111] value=" "
          value[4]: Number[111,114] value=0.95 value[111,114]
        value[5]: Whitespace[115,116] value=" "
        value[6]: Ident[116,117] value="c"
        value[7]: Whitespace[117,118] value=" "
        value[8]: Function[118,130] name="calc" name[118,122]
          value[0]: Ident[123,124] value="h"
          value[1]: Whitespace[124,125] value=" "
          value[2]: Delim[125,126] value="-"
          value[3]: Whitespace[126,127] value=" "
          value[4]: Number[127,129] value=30 integer value[127,129]
  rules[2]: QualifiedRule[133,197] block[134,197]
    prelude: Ident[133,134] value="c"
    declarations: Declaration[135,196] name="color" name[135,140] value[141,196]
      value: Function[141,196] name="oklch" name[141,146]
        value[0]: Ident[147,151] value="from"
        value[1]: Whitespace[151,152] value=" "
        value[2]: Function[152,176] name="hsl" name[152,155]
          value[0]: Number[156,162] value=299.61 value[156,162]
          value[1]: Whitespace[162,163] value=" "
          value[2]: Percentage[163,168] value=9.16 value[163,167]
          value[3]: Whitespace[168,169] value=" "
          value[4]: Percentage[169,175] value=89.28 value[169,174]
        value[3]: Whitespace[176,177] value=" "
        value[4]: Function[177,190] name="calc" name[177,181]
          value[0]: Ident[182,183] value="l"
          value[1]: Whitespace[183,184] value=" "
          value[2]: Delim[184,185] value="*"
          value[3]: Whitespace[185,186] value=" "
          value[4]: Number[186,189] value=0.95 value[186,189]
        value[5]: Whitespace[190,191] value=" "
        value[6]: Ident[191,192] value="c"
        value[7]: Whitespace[192,193] value=" "
        value[8]: Number[193,195] value=20 integer value[193,195]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from hsl(299.61 9.16% 89.28%) calc(l * 0.95) c calc(h - 30));
}
b {
  color: oklch(from #808080 calc(l * 0.95) c calc(h - 30));
}
c {
  color: oklch(from hsl(299.61 9.16% 89.28%) calc(l * 0.95) c 20);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from hsl(299.61 9.16% 89.28%) calc(l*.95) c calc(h - 30))}b{color:#777}c{color:oklch(from hsl(299.61 9.16% 89.28%) calc(l*.95) c 20)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from hsl(299.61 9.16% 89.28%) calc(l * .95) c calc(h - 30))}
b{color:oklch(from #808080 calc(l * .95) c calc(h - 30))}
c{color:oklch(from hsl(299.61 9.16% 89.28%) calc(l * .95) c 20)}

```
