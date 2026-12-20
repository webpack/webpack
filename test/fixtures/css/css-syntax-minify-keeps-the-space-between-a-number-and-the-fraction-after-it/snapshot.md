## tokenizes: tokens

```
comment[0,81|2,79|0,2]/* whitespace[81,82] ident[82,83] whitespace[83,84] left-curly-bracket[84,85] whitespace[85,88] ident[88,94] colon[94,95] whitespace[95,96] number[96,97]integer whitespace[97,98] dimension[98,102|98,100|100,102]number semicolon[102,103] whitespace[103,106] ident[106,116] colon[116,117] whitespace[117,118] dimension[118,121|118,119|119,121]integer whitespace[121,122] dimension[122,125|122,123|123,125]integer whitespace[125,126] number[126,127]integer whitespace[127,128] dimension[128,132|128,130|130,132]number whitespace[132,133] ident[133,136] comma[136,137] whitespace[137,138] number[138,139]integer whitespace[139,140] number[140,141]integer whitespace[141,142] number[142,143]integer whitespace[143,144] dimension[144,148|144,146|146,148]number whitespace[148,149] ident[149,153] semicolon[153,154] whitespace[154,157] ident[157,167] colon[167,168] whitespace[168,169] ident[169,174] whitespace[174,175] dimension[175,178|175,177|177,178]number comma[178,179] whitespace[179,180] ident[180,182] whitespace[182,183] dimension[183,186|183,185|185,186]number comma[186,187] whitespace[187,188] ident[188,191] whitespace[191,192] dimension[192,196|192,195|195,196]number semicolon[196,197] whitespace[197,198] right-curly-bracket[198,199] whitespace[199,200] end=200
```

## parses: tree

```
Stylesheet[81,200]
  rules: QualifiedRule[82,199] block[84,199]
    prelude[0]: Ident[82,83] value="a"
    prelude[1]: Whitespace[83,84] value=" "
    declarations[0]: Declaration[88,102] name="margin" name[88,94] value[96,102]
      value[0]: Number[96,97] value=0 integer value[96,97]
      value[1]: Whitespace[97,98] value=" "
      value[2]: Dimension[98,102] name="em" value=0.5 name[100,102] value[98,100]
    declarations[1]: Declaration[106,153] name="box-shadow" name[106,116] value[118,153]
      value[0]: Dimension[118,121] name="px" value=1 integer name[119,121] value[118,119]
      value[1]: Whitespace[121,122] value=" "
      value[2]: Dimension[122,125] name="px" value=2 integer name[123,125] value[122,123]
      value[3]: Whitespace[125,126] value=" "
      value[4]: Number[126,127] value=0 integer value[126,127]
      value[5]: Whitespace[127,128] value=" "
      value[6]: Dimension[128,132] name="em" value=0.5 name[130,132] value[128,130]
      value[7]: Whitespace[132,133] value=" "
      value[8]: Ident[133,136] value="red"
      value[9]: Comma[136,137] value=","
      value[10]: Whitespace[137,138] value=" "
      value[11]: Number[138,139] value=0 integer value[138,139]
      value[12]: Whitespace[139,140] value=" "
      value[13]: Number[140,141] value=0 integer value[140,141]
      value[14]: Whitespace[141,142] value=" "
      value[15]: Number[142,143] value=0 integer value[142,143]
      value[16]: Whitespace[143,144] value=" "
      value[17]: Dimension[144,148] name="em" value=0.1 name[146,148] value[144,146]
      value[18]: Whitespace[148,149] value=" "
      value[19]: Ident[149,153] value="blue"
    declarations[2]: Declaration[157,196] name="transition" name[157,167] value[169,196]
      value[0]: Ident[169,174] value="color"
      value[1]: Whitespace[174,175] value=" "
      value[2]: Dimension[175,178] name="s" value=0.5 name[177,178] value[175,177]
      value[3]: Comma[178,179] value=","
      value[4]: Whitespace[179,180] value=" "
      value[5]: Ident[180,182] value="x1"
      value[6]: Whitespace[182,183] value=" "
      value[7]: Dimension[183,186] name="s" value=0.5 name[185,186] value[183,185]
      value[8]: Comma[186,187] value=","
      value[9]: Whitespace[187,188] value=" "
      value[10]: Ident[188,191] value="xy1"
      value[11]: Whitespace[191,192] value=" "
      value[12]: Dimension[192,196] name="s" value=0.25 name[195,196] value[192,195]
```

## prints {"mode":"beautify"}: code

```
/* A number the value starts with, one after a separator, one ending an ident. */
a {
  margin: 0 0.5em;
  box-shadow:
    1px 2px 0 0.5em red,
    0 0 0 0.1em blue;
  transition:
    color 0.5s,
    x1 0.5s,
    xy1 0.25s;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 .5em;transition:color.5s,x1.5s,xy1.25s;box-shadow:1px 2px 0 .5em red,0 0 0 .1em blue}
```

## prints {"mode":"copy"}: code

```
/* A number the value starts with, one after a separator, one ending an ident. */
a {
  margin: 0 .5em;
  box-shadow: 1px 2px 0 .5em red, 0 0 0 .1em blue;
  transition: color .5s, x1 .5s, xy1 .25s;
}

```
