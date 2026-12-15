## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,18] colon[18,19] whitespace[19,20] function[20,24|20,23] ident[24,36] right-parenthesis[36,37] whitespace[37,38] url[38,76|42,75] whitespace[76,77] percentage[77,81|77,80]integer whitespace[81,82] number[82,83]integer whitespace[83,84] ident[84,92] semicolon[92,93] whitespace[93,96] ident[96,106] colon[106,107] whitespace[107,108] number[108,109]integer whitespace[109,110] number[110,111]integer whitespace[111,112] dimension[112,115|112,113|113,115]integer whitespace[115,116] dimension[116,119|116,117|117,119]integer whitespace[119,120] function[120,125|120,124] number[125,127]integer comma[127,128] whitespace[128,129] number[129,132]integer comma[132,133] whitespace[133,134] number[134,137]integer comma[137,138] whitespace[138,139] number[139,143]number right-parenthesis[143,144] comma[144,145] whitespace[145,146] number[146,147]integer whitespace[147,148] dimension[148,151|148,149|149,151]integer whitespace[151,152] dimension[152,155|152,153|153,155]integer whitespace[155,156] function[156,161|156,160] number[161,162]integer comma[162,163] whitespace[163,164] number[164,165]integer comma[165,166] whitespace[166,167] number[167,168]integer comma[168,169] whitespace[169,170] number[170,174]number right-parenthesis[174,175] semicolon[175,176] whitespace[176,179] ident[179,193] colon[193,194] whitespace[194,195] function[195,200|195,199] function[200,204|200,203] ident[204,249] right-parenthesis[249,250] whitespace[250,251] delim[251,252] whitespace[252,253] function[253,257|253,256] ident[257,288] right-parenthesis[288,289] right-parenthesis[289,290] semicolon[290,291] whitespace[291,292] right-curly-bracket[292,293] whitespace[293,294] end=294
```

## parses: tree

```
Stylesheet[0,294]
  rules: QualifiedRule[0,293] block[4,293]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations[0]: Declaration[8,92] name="background" name[8,18] value[20,92]
      value[0]: Function[20,37] name="var" name[20,23]
        value: Ident[24,36] value="fig-light-02"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Url[38,76] value="/images/inset-shadow-east-ltr.png" value[42,75]
      value[3]: Whitespace[76,77] value=" "
      value[4]: Percentage[77,81] value=100 integer value[77,80]
      value[5]: Whitespace[81,82] value=" "
      value[6]: Number[82,83] value=0 integer value[82,83]
      value[7]: Whitespace[83,84] value=" "
      value[8]: Ident[84,92] value="repeat-y"
    declarations[1]: Declaration[96,175] name="box-shadow" name[96,106] value[108,175]
      value[0]: Number[108,109] value=0 integer value[108,109]
      value[1]: Whitespace[109,110] value=" "
      value[2]: Number[110,111] value=0 integer value[110,111]
      value[3]: Whitespace[111,112] value=" "
      value[4]: Dimension[112,115] name="px" value=1 integer name[113,115] value[112,113]
      value[5]: Whitespace[115,116] value=" "
      value[6]: Dimension[116,119] name="px" value=2 integer name[117,119] value[116,117]
      value[7]: Whitespace[119,120] value=" "
      value[8]: Function[120,144] name="rgba" name[120,124]
        value[0]: Number[125,127] value=88 integer value[125,127]
        value[1]: Comma[127,128] value=","
        value[2]: Whitespace[128,129] value=" "
        value[3]: Number[129,132] value=144 integer value[129,132]
        value[4]: Comma[132,133] value=","
        value[5]: Whitespace[133,134] value=" "
        value[6]: Number[134,137] value=255 integer value[134,137]
        value[7]: Comma[137,138] value=","
        value[8]: Whitespace[138,139] value=" "
        value[9]: Number[139,143] value=0.75 value[139,143]
      value[9]: Comma[144,145] value=","
      value[10]: Whitespace[145,146] value=" "
      value[11]: Number[146,147] value=0 integer value[146,147]
      value[12]: Whitespace[147,148] value=" "
      value[13]: Dimension[148,151] name="px" value=1 integer name[149,151] value[148,149]
      value[14]: Whitespace[151,152] value=" "
      value[15]: Dimension[152,155] name="px" value=1 integer name[153,155] value[152,153]
      value[16]: Whitespace[155,156] value=" "
      value[17]: Function[156,175] name="rgba" name[156,160]
        value[0]: Number[161,162] value=0 integer value[161,162]
        value[1]: Comma[162,163] value=","
        value[2]: Whitespace[163,164] value=" "
        value[3]: Number[164,165] value=0 integer value[164,165]
        value[4]: Comma[165,166] value=","
        value[5]: Whitespace[166,167] value=" "
        value[6]: Number[167,168] value=0 integer value[167,168]
        value[7]: Comma[168,169] value=","
        value[8]: Whitespace[169,170] value=" "
        value[9]: Number[170,174] value=0.15 value[170,174]
    declarations[2]: Declaration[179,290] name="padding-bottom" name[179,193] value[195,290]
      value: Function[195,290] name="calc" name[195,199]
        value[0]: Function[200,250] name="var" name[200,203]
          value: Ident[204,249] value="ads-help-tray-footer-with-support-link-height"
        value[1]: Whitespace[250,251] value=" "
        value[2]: Delim[251,252] value="+"
        value[3]: Whitespace[252,253] value=" "
        value[4]: Function[253,289] name="var" name[253,256]
          value: Ident[257,288] value="ads-help-tray-header-height-new"
```

## prints {"mode":"beautify"}: code

```
div {
  background: var(fig-light-02) url(/images/inset-shadow-east-ltr.png) 100% 0
    repeat-y;
  box-shadow:
    0 0 1px 2px rgba(88, 144, 255, 0.75),
    0 1px 1px rgba(0, 0, 0, 0.15);
  padding-bottom: calc(
    var(ads-help-tray-footer-with-support-link-height) +
      var(ads-help-tray-header-height-new)
  );
}

```

## prints {"mode":"minify"}: code

```
div{background:var(fig-light-02)url(/images/inset-shadow-east-ltr.png)100%0 repeat-y;padding-bottom:calc(var(ads-help-tray-footer-with-support-link-height) + var(ads-help-tray-header-height-new));box-shadow:0 0 1px 2px#5890ffbf,0 1px 1px#00000026}
```

## prints {"mode":"copy"}: code

```
div {
  background: var(fig-light-02) url(/images/inset-shadow-east-ltr.png) 100% 0 repeat-y;
  box-shadow: 0 0 1px 2px rgba(88, 144, 255, 0.75), 0 1px 1px rgba(0, 0, 0, 0.15);
  padding-bottom: calc(var(ads-help-tray-footer-with-support-link-height) + var(ads-help-tray-header-height-new));
}

```
