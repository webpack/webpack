## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,17] whitespace[17,18] ident[18,21] whitespace[21,22] left-parenthesis[22,23] ident[23,28] right-parenthesis[28,29] whitespace[29,30] comma[30,31] whitespace[31,32] ident[32,37] whitespace[37,38] ident[38,41] whitespace[41,42] left-parenthesis[42,43] ident[43,48] right-parenthesis[48,49] whitespace[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] whitespace[52,53] at-keyword[53,66|54,66] whitespace[66,67] ident[67,87] whitespace[87,88] left-parenthesis[88,89] whitespace[89,93] ident[93,98] whitespace[98,102] delim[102,103] delim[103,104] dimension[104,109|104,107|107,109]integer whitespace[109,114] right-parenthesis[114,115] whitespace[115,116] ident[116,119] whitespace[119,120] left-parenthesis[120,121] ident[121,126] delim[126,127] delim[127,128] whitespace[128,132] dimension[132,138|132,136|136,138]integer whitespace[138,142] right-parenthesis[142,143] semicolon[143,144] whitespace[144,145] at-keyword[145,151|146,151] whitespace[151,152] left-parenthesis[152,153] whitespace[153,155] ident[155,160] whitespace[160,161] delim[161,162] whitespace[162,163] dimension[163,169|163,167|167,169]integer whitespace[169,171] right-parenthesis[171,172] comma[172,173] left-parenthesis[173,174] dimension[174,179|174,177|177,179]integer whitespace[179,180] delim[180,181] delim[181,182] whitespace[182,183] ident[183,188] whitespace[188,189] delim[189,190] delim[190,191] whitespace[191,192] dimension[192,198|192,196|196,198]integer right-parenthesis[198,199] whitespace[199,200] left-curly-bracket[200,201] right-curly-bracket[201,202] whitespace[202,203] at-keyword[203,209|204,209] whitespace[209,210] left-parenthesis[210,211] ident[211,223] whitespace[223,226] delim[226,227] whitespace[227,229] dimension[229,234|229,232|232,234]integer right-parenthesis[234,235] comma[235,236] left-parenthesis[236,237] ident[237,242] whitespace[242,243] delim[243,244] whitespace[244,245] delim[245,246] whitespace[246,247] dimension[247,252|247,250|250,252]integer right-parenthesis[252,253] whitespace[253,254] left-curly-bracket[254,255] right-curly-bracket[255,256] whitespace[256,257] end=257
```

## parses: tree

```
Stylesheet[0,257]
  rules[0]: AtRule[0,52] name="media" name[1,6] block[50,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,17] value="screen"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: Ident[18,21] value="and"
    prelude[6]: Whitespace[21,22] value=" "
    prelude[7]: SimpleBlock[22,29] value="("
      value: Ident[23,28] value="color"
    prelude[8]: Whitespace[29,30] value=" "
    prelude[9]: Comma[30,31] value=","
    prelude[10]: Whitespace[31,32] value=" "
    prelude[11]: Ident[32,37] value="print"
    prelude[12]: Whitespace[37,38] value=" "
    prelude[13]: Ident[38,41] value="and"
    prelude[14]: Whitespace[41,42] value=" "
    prelude[15]: SimpleBlock[42,49] value="("
      value: Ident[43,48] value="color"
    prelude[16]: Whitespace[49,50] value=" "
  rules[1]: AtRule[53,143] name="custom-media" name[54,66]
    prelude[0]: Whitespace[66,67] value=" "
    prelude[1]: Ident[67,87] value="--only-medium-screen"
    prelude[2]: Whitespace[87,88] value=" "
    prelude[3]: SimpleBlock[88,115] value="("
      value[0]: Whitespace[89,93] value="    "
      value[1]: Ident[93,98] value="width"
      value[2]: Whitespace[98,102] value="    "
      value[3]: Delim[102,103] value=">"
      value[4]: Delim[103,104] value="="
      value[5]: Dimension[104,109] name="px" value=500 integer name[107,109] value[104,107]
      value[6]: Whitespace[109,114] value="     "
    prelude[4]: Whitespace[115,116] value=" "
    prelude[5]: Ident[116,119] value="and"
    prelude[6]: Whitespace[119,120] value=" "
    prelude[7]: SimpleBlock[120,143] value="("
      value[0]: Ident[121,126] value="width"
      value[1]: Delim[126,127] value="<"
      value[2]: Delim[127,128] value="="
      value[3]: Whitespace[128,132] value="    "
      value[4]: Dimension[132,138] name="px" value=1200 integer name[136,138] value[132,136]
      value[5]: Whitespace[138,142] value="    "
  rules[2]: AtRule[145,202] name="media" name[146,151] block[200,202]
    prelude[0]: Whitespace[151,152] value=" "
    prelude[1]: SimpleBlock[152,172] value="("
      value[0]: Whitespace[153,155] value="  "
      value[1]: Ident[155,160] value="width"
      value[2]: Whitespace[160,161] value=" "
      value[3]: Delim[161,162] value=">"
      value[4]: Whitespace[162,163] value=" "
      value[5]: Dimension[163,169] name="px" value=1024 integer name[167,169] value[163,167]
      value[6]: Whitespace[169,171] value="  "
    prelude[2]: Comma[172,173] value=","
    prelude[3]: SimpleBlock[173,199] value="("
      value[0]: Dimension[174,179] name="px" value=500 integer name[177,179] value[174,177]
      value[1]: Whitespace[179,180] value=" "
      value[2]: Delim[180,181] value="<"
      value[3]: Delim[181,182] value="="
      value[4]: Whitespace[182,183] value=" "
      value[5]: Ident[183,188] value="width"
      value[6]: Whitespace[188,189] value=" "
      value[7]: Delim[189,190] value="<"
      value[8]: Delim[190,191] value="="
      value[9]: Whitespace[191,192] value=" "
      value[10]: Dimension[192,198] name="px" value=1200 integer name[196,198] value[192,196]
    prelude[4]: Whitespace[199,200] value=" "
  rules[3]: AtRule[203,256] name="media" name[204,209] block[254,256]
    prelude[0]: Whitespace[209,210] value=" "
    prelude[1]: SimpleBlock[210,235] value="("
      value[0]: Ident[211,223] value="future-token"
      value[1]: Whitespace[223,226] value="   "
      value[2]: Delim[226,227] value=">"
      value[3]: Whitespace[227,229] value="  "
      value[4]: Dimension[229,234] name="px" value=100 integer name[232,234] value[229,232]
    prelude[2]: Comma[235,236] value=","
    prelude[3]: SimpleBlock[236,253] value="("
      value[0]: Ident[237,242] value="width"
      value[1]: Whitespace[242,243] value=" "
      value[2]: Delim[243,244] value=">"
      value[3]: Whitespace[244,245] value=" "
      value[4]: Delim[245,246] value="="
      value[5]: Whitespace[246,247] value=" "
      value[6]: Dimension[247,252] name="px" value=100 integer name[250,252] value[247,250]
    prelude[4]: Whitespace[253,254] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not screen and (color), print and (color) {
}
@custom-media --only-medium-screen (width >=500px) and (width<= 1200px);
@media (width > 1024px), (500px <= width <= 1200px) {
}
@media (future-token > 100px), (width > = 100px) {
}

```

## prints {"mode":"minify"}: code

```
@custom-media --only-medium-screen (500px<=width<=1200px);
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@media not screen and (color),
  print and (color) {
}
@custom-media --only-medium-screen (width >=500px) and (width<= 1200px);
@media (width > 1024px),
  (500px <= width <= 1200px) {
}
@media (future-token > 100px),
  (width > = 100px) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@media not screen and (color),
    print and (color) {
}
@custom-media --only-medium-screen (width >=500px) and (width<= 1200px);
@media (width > 1024px),
    (500px <= width <= 1200px) {
}
@media (future-token > 100px),
    (width > = 100px) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@custom-media --only-medium-screen (500px<=width<=1200px);
```

## prints {"mode":"copy"}: code

```
@media not screen and (color) , print and (color) {}
@custom-media --only-medium-screen (    width    >=500px     ) and (width<=    1200px    );
@media (  width > 1024px  ),(500px <= width <= 1200px) {}
@media (future-token   >  100px),(width > = 100px) {}

```
