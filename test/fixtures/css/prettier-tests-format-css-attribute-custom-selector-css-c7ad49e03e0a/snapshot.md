## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,24] whitespace[24,25] ident[25,26] left-square-bracket[26,27] ident[27,32] delim[32,33] delim[33,34] string[34,41|35,40] right-square-bracket[41,42] comma[42,43] whitespace[43,44] ident[44,45] left-square-bracket[45,46] ident[46,51] delim[51,52] delim[52,53] string[53,61|54,60] right-square-bracket[61,62] semicolon[62,63] whitespace[63,64] at-keyword[64,80|65,80] whitespace[80,81] colon[81,82] ident[82,88] whitespace[88,89] ident[89,90] left-square-bracket[90,91] whitespace[91,92] ident[92,97] whitespace[97,98] delim[98,99] delim[99,100] whitespace[100,101] string[101,108|102,107] whitespace[108,109] right-square-bracket[109,110] comma[110,111] whitespace[111,112] ident[112,113] left-square-bracket[113,114] whitespace[114,115] ident[115,120] whitespace[120,121] delim[121,122] delim[122,123] whitespace[123,124] string[124,132|125,131] whitespace[132,133] right-square-bracket[133,134] semicolon[134,135] whitespace[135,136] at-keyword[136,152|137,152] whitespace[152,153] colon[153,154] ident[154,160] whitespace[160,161] ident[161,162] left-square-bracket[162,163] whitespace[163,164] ident[164,169] whitespace[169,170] delim[170,171] delim[171,172] whitespace[172,173] string[173,180|174,179] whitespace[180,181] right-square-bracket[181,182] whitespace[182,183] comma[183,184] whitespace[184,185] ident[185,186] left-square-bracket[186,187] whitespace[187,188] ident[188,193] whitespace[193,194] delim[194,195] delim[195,196] whitespace[196,197] string[197,205|198,204] whitespace[205,206] right-square-bracket[206,207] whitespace[207,208] semicolon[208,209] whitespace[209,210] end=210
```

## parses: tree

```
Stylesheet[0,210]
  rules[0]: AtRule[0,62] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,24] value="--icon"
    prelude[3]: Whitespace[24,25] value=" "
    prelude[4]: Ident[25,26] value="i"
    prelude[5]: SimpleBlock[26,42] value="["
      value[0]: Ident[27,32] value="class"
      value[1]: Delim[32,33] value="^"
      value[2]: Delim[33,34] value="="
      value[3]: String[34,41] value="icon-" value[35,40]
    prelude[6]: Comma[42,43] value=","
    prelude[7]: Whitespace[43,44] value=" "
    prelude[8]: Ident[44,45] value="i"
    prelude[9]: SimpleBlock[45,62] value="["
      value[0]: Ident[46,51] value="class"
      value[1]: Delim[51,52] value="*"
      value[2]: Delim[52,53] value="="
      value[3]: String[53,61] value=" icon-" value[54,60]
  rules[1]: AtRule[64,134] name="custom-selector" name[65,80]
    prelude[0]: Whitespace[80,81] value=" "
    prelude[1]: Colon[81,82] value=":"
    prelude[2]: Ident[82,88] value="--icon"
    prelude[3]: Whitespace[88,89] value=" "
    prelude[4]: Ident[89,90] value="i"
    prelude[5]: SimpleBlock[90,110] value="["
      value[0]: Whitespace[91,92] value=" "
      value[1]: Ident[92,97] value="class"
      value[2]: Whitespace[97,98] value=" "
      value[3]: Delim[98,99] value="^"
      value[4]: Delim[99,100] value="="
      value[5]: Whitespace[100,101] value=" "
      value[6]: String[101,108] value="icon-" value[102,107]
      value[7]: Whitespace[108,109] value=" "
    prelude[6]: Comma[110,111] value=","
    prelude[7]: Whitespace[111,112] value=" "
    prelude[8]: Ident[112,113] value="i"
    prelude[9]: SimpleBlock[113,134] value="["
      value[0]: Whitespace[114,115] value=" "
      value[1]: Ident[115,120] value="class"
      value[2]: Whitespace[120,121] value=" "
      value[3]: Delim[121,122] value="*"
      value[4]: Delim[122,123] value="="
      value[5]: Whitespace[123,124] value=" "
      value[6]: String[124,132] value=" icon-" value[125,131]
      value[7]: Whitespace[132,133] value=" "
  rules[2]: AtRule[136,208] name="custom-selector" name[137,152]
    prelude[0]: Whitespace[152,153] value="\n"
    prelude[1]: Colon[153,154] value=":"
    prelude[2]: Ident[154,160] value="--icon"
    prelude[3]: Whitespace[160,161] value="\n"
    prelude[4]: Ident[161,162] value="i"
    prelude[5]: SimpleBlock[162,182] value="["
      value[0]: Whitespace[163,164] value="\n"
      value[1]: Ident[164,169] value="class"
      value[2]: Whitespace[169,170] value="\n"
      value[3]: Delim[170,171] value="^"
      value[4]: Delim[171,172] value="="
      value[5]: Whitespace[172,173] value="\n"
      value[6]: String[173,180] value="icon-" value[174,179]
      value[7]: Whitespace[180,181] value="\n"
    prelude[6]: Whitespace[182,183] value="\n"
    prelude[7]: Comma[183,184] value=","
    prelude[8]: Whitespace[184,185] value="\n"
    prelude[9]: Ident[185,186] value="i"
    prelude[10]: SimpleBlock[186,207] value="["
      value[0]: Whitespace[187,188] value="\n"
      value[1]: Ident[188,193] value="class"
      value[2]: Whitespace[193,194] value="\n"
      value[3]: Delim[194,195] value="*"
      value[4]: Delim[195,196] value="="
      value[5]: Whitespace[196,197] value="\n"
      value[6]: String[197,205] value=" icon-" value[198,204]
      value[7]: Whitespace[205,206] value="\n"
    prelude[11]: Whitespace[207,208] value="\n"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--icon i[class^='icon-'], i[class*=' icon-'];
@custom-selector :--icon i[ class ^= 'icon-' ], i[ class *= ' icon-' ];
@custom-selector :--icon i[
class
^=
'icon-'
] , i[
class
*=
' icon-'
];
```

## prints {"mode":"minify"}: code

```
@custom-selector :--icon i[class^="icon-"],i[class*=" icon-"];@custom-selector :--icon i[class ^= "icon-"],i[class *= " icon-"];@custom-selector :--icon i[class ^= "icon-"],i[class *= " icon-"];
```

## prints {"mode":"copy"}: code

```
@custom-selector :--icon i[class^='icon-'], i[class*=' icon-'];
@custom-selector :--icon i[ class ^= 'icon-' ], i[ class *= ' icon-' ];
@custom-selector
:--icon
i[
class
^=
'icon-'
]
,
i[
class
*=
' icon-'
]
;

```
