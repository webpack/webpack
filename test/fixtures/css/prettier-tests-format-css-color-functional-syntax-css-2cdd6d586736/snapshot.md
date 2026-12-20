## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,11] ident[11,16] colon[16,17] whitespace[17,18] function[18,22|18,21] number[22,25]integer comma[25,26] whitespace[26,27] number[27,28]integer comma[28,29] whitespace[29,30] number[30,33]integer right-parenthesis[33,34] semicolon[34,35] whitespace[35,40] ident[40,45] colon[45,46] whitespace[46,47] function[47,51|47,50] percentage[51,55|51,54]integer comma[55,56] whitespace[56,57] percentage[57,59|57,58]integer comma[59,60] whitespace[60,61] percentage[61,64|61,63]integer right-parenthesis[64,65] semicolon[65,66] whitespace[66,71] ident[71,76] colon[76,77] whitespace[77,78] function[78,83|78,82] number[83,85]integer comma[85,86] whitespace[86,87] number[87,90]integer comma[90,91] whitespace[91,92] number[92,94]integer comma[94,95] whitespace[95,96] number[96,99]number right-parenthesis[99,100] semicolon[100,101] whitespace[101,106] ident[106,111] colon[111,112] whitespace[112,113] function[113,117|113,116] dimension[117,124|117,120|120,124]number comma[124,125] whitespace[125,126] percentage[126,129|126,128]integer comma[129,130] whitespace[130,131] percentage[131,134|131,133]integer right-parenthesis[134,135] semicolon[135,136] whitespace[136,141] ident[141,146] colon[146,147] whitespace[147,148] function[148,152|148,151] number[152,155]integer whitespace[155,156] percentage[156,159|156,158]integer whitespace[159,160] percentage[160,163|160,162]integer whitespace[163,164] delim[164,165] whitespace[165,166] number[166,169]number right-parenthesis[169,170] semicolon[170,171] whitespace[171,176] ident[176,181] colon[181,182] whitespace[182,183] function[183,188|183,187] number[188,191]integer comma[191,192] whitespace[192,193] percentage[193,197|193,196]integer comma[197,198] whitespace[198,199] percentage[199,202|199,201]integer comma[202,203] whitespace[203,204] number[204,207]number right-parenthesis[207,208] whitespace[208,209] right-curly-bracket[209,210] whitespace[210,211] end=211
```

## parses: tree

```
Stylesheet[0,211]
  rules: QualifiedRule[0,210] block[5,210]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[11,34] name="color" name[11,16] value[18,34]
      value: Function[18,34] name="rgb" name[18,21]
        value[0]: Number[22,25] value=255 integer value[22,25]
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Number[27,28] value=0 integer value[27,28]
        value[4]: Comma[28,29] value=","
        value[5]: Whitespace[29,30] value=" "
        value[6]: Number[30,33] value=153 integer value[30,33]
    declarations[1]: Declaration[40,65] name="color" name[40,45] value[47,65]
      value: Function[47,65] name="rgb" name[47,50]
        value[0]: Percentage[51,55] value=100 integer value[51,54]
        value[1]: Comma[55,56] value=","
        value[2]: Whitespace[56,57] value=" "
        value[3]: Percentage[57,59] value=0 integer value[57,58]
        value[4]: Comma[59,60] value=","
        value[5]: Whitespace[60,61] value=" "
        value[6]: Percentage[61,64] value=60 integer value[61,63]
    declarations[2]: Declaration[71,100] name="color" name[71,76] value[78,100]
      value: Function[78,100] name="rgba" name[78,82]
        value[0]: Number[83,85] value=51 integer value[83,85]
        value[1]: Comma[85,86] value=","
        value[2]: Whitespace[86,87] value=" "
        value[3]: Number[87,90] value=170 integer value[87,90]
        value[4]: Comma[90,91] value=","
        value[5]: Whitespace[91,92] value=" "
        value[6]: Number[92,94] value=51 integer value[92,94]
        value[7]: Comma[94,95] value=","
        value[8]: Whitespace[95,96] value=" "
        value[9]: Number[96,99] value=0.1 value[96,99]
    declarations[3]: Declaration[106,135] name="color" name[106,111] value[113,135]
      value: Function[113,135] name="hsl" name[113,116]
        value[0]: Dimension[117,124] name="turn" value=0.75 name[120,124] value[117,120]
        value[1]: Comma[124,125] value=","
        value[2]: Whitespace[125,126] value=" "
        value[3]: Percentage[126,129] value=60 integer value[126,128]
        value[4]: Comma[129,130] value=","
        value[5]: Whitespace[130,131] value=" "
        value[6]: Percentage[131,134] value=70 integer value[131,133]
    declarations[4]: Declaration[141,170] name="color" name[141,146] value[148,170]
      value: Function[148,170] name="hsl" name[148,151]
        value[0]: Number[152,155] value=270 integer value[152,155]
        value[1]: Whitespace[155,156] value=" "
        value[2]: Percentage[156,159] value=60 integer value[156,158]
        value[3]: Whitespace[159,160] value=" "
        value[4]: Percentage[160,163] value=50 integer value[160,162]
        value[5]: Whitespace[163,164] value=" "
        value[6]: Delim[164,165] value="/"
        value[7]: Whitespace[165,166] value=" "
        value[8]: Number[166,169] value=0.15 value[166,169]
    declarations[5]: Declaration[176,209] name="color" name[176,181] value[183,208]
      value: Function[183,208] name="hsla" name[183,187]
        value[0]: Number[188,191] value=240 integer value[188,191]
        value[1]: Comma[191,192] value=","
        value[2]: Whitespace[192,193] value=" "
        value[3]: Percentage[193,197] value=100 integer value[193,196]
        value[4]: Comma[197,198] value=","
        value[5]: Whitespace[198,199] value=" "
        value[6]: Percentage[199,202] value=50 integer value[199,201]
        value[7]: Comma[202,203] value=","
        value[8]: Whitespace[203,204] value=" "
        value[9]: Number[204,207] value=0.05 value[204,207]
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: rgb(255, 0, 153);
  color: rgb(100%, 0%, 60%);
  color: rgba(51, 170, 51, 0.1);
  color: hsl(0.75turn, 60%, 70%);
  color: hsl(270 60% 50% / 0.15);
  color: hsla(240, 100%, 50%, 0.05);
}

```

## prints {"mode":"minify"}: code

```
.foo{color:#f09;color:hsl(270deg,60%,70%);color:hsl(270 60% 50% / .15);color:#0000ff0d}
```

## prints {"mode":"copy"}: code

```
.foo {
    color: rgb(255, 0, 153);
    color: rgb(100%, 0%, 60%);
    color: rgba(51, 170, 51, 0.1);
    color: hsl(.75turn, 60%, 70%);
    color: hsl(270 60% 50% / .15);
    color: hsla(240, 100%, 50%, .05)
}

```
