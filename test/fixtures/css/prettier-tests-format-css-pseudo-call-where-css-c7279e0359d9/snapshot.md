## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] hash[7,10|8,10]# colon[10,11] ident[11,18] whitespace[18,19] delim[19,20] whitespace[20,21] hash[21,26|22,26]# colon[26,27] ident[27,34] whitespace[34,35] delim[35,36] whitespace[36,37] hash[37,40|38,40]# colon[40,41] ident[41,48] comma[48,49] whitespace[49,50] hash[50,53|51,53]# colon[53,54] ident[54,61] whitespace[61,62] delim[62,63] whitespace[63,64] hash[64,69|65,69]# colon[69,70] ident[70,77] whitespace[77,78] delim[78,79] whitespace[79,80] hash[80,83|81,83]# colon[83,84] ident[84,91] comma[91,92] whitespace[92,93] hash[93,96|94,96]# colon[96,97] ident[97,104] whitespace[104,105] delim[105,106] whitespace[106,107] hash[107,112|108,112]# colon[112,113] ident[113,120] whitespace[120,121] delim[121,122] whitespace[122,123] hash[123,126|124,126]# colon[126,127] ident[127,134] right-parenthesis[134,135] whitespace[135,136] delim[136,137] whitespace[137,138] hash[138,145|139,145]# whitespace[145,146] delim[146,147] whitespace[147,148] hash[148,150|149,150]# whitespace[150,151] left-curly-bracket[151,152] whitespace[152,153] ident[153,160] colon[160,161] whitespace[161,162] ident[162,167] semicolon[167,168] whitespace[168,169] right-curly-bracket[169,170] whitespace[170,172] colon[172,173] function[173,179|173,178] ident[179,181] comma[181,182] whitespace[182,183] ident[183,185] comma[185,186] whitespace[186,187] ident[187,191] colon[191,192] ident[192,203] right-parenthesis[203,204] whitespace[204,205] colon[205,206] function[206,212|206,211] ident[212,214] comma[214,215] whitespace[215,216] ident[216,218] right-parenthesis[218,219] whitespace[219,220] left-curly-bracket[220,221] whitespace[221,226] ident[226,231] colon[231,232] whitespace[232,233] ident[233,238] semicolon[238,239] whitespace[239,240] right-curly-bracket[240,241] whitespace[241,243] colon[243,244] function[244,250|244,249] ident[250,252] comma[252,253] whitespace[253,254] ident[254,256] right-parenthesis[256,257] whitespace[257,258] colon[258,259] function[259,265|259,264] ident[265,267] comma[267,268] whitespace[268,269] ident[269,271] right-parenthesis[271,272] whitespace[272,273] ident[273,275] whitespace[275,276] left-curly-bracket[276,277] whitespace[277,282] ident[282,297] colon[297,298] whitespace[298,299] ident[299,310] semicolon[310,311] whitespace[311,316] ident[316,321] colon[321,322] whitespace[322,323] ident[323,332] semicolon[332,333] whitespace[333,334] right-curly-bracket[334,335] whitespace[335,337] colon[337,338] function[338,341|338,340] ident[341,348] delim[348,349] ident[349,359] comma[359,360] whitespace[360,361] ident[361,366] delim[366,367] ident[367,377] comma[377,378] whitespace[378,379] ident[379,385] delim[385,386] ident[386,396] right-parenthesis[396,397] whitespace[397,398] ident[398,399] whitespace[399,400] left-curly-bracket[400,401] whitespace[401,404] ident[404,409] colon[409,410] whitespace[410,411] ident[411,414] semicolon[414,415] whitespace[415,416] right-curly-bracket[416,417] whitespace[417,419] colon[419,420] function[420,426|420,425] ident[426,433] delim[433,434] ident[434,447] comma[447,448] whitespace[448,449] ident[449,454] delim[454,455] ident[455,468] comma[468,469] whitespace[469,470] ident[470,476] delim[476,477] ident[477,490] right-parenthesis[490,491] whitespace[491,492] ident[492,493] whitespace[493,494] left-curly-bracket[494,495] whitespace[495,498] ident[498,503] colon[503,504] whitespace[504,505] ident[505,511] semicolon[511,512] whitespace[512,513] right-curly-bracket[513,514] whitespace[514,515] end=515
```

## parses: tree

```
Stylesheet[0,515]
  rules[0]: QualifiedRule[0,170] block[151,170]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,135] name="where" name[1,6]
      value[0]: Hash[7,10] value="p0" id name[8,10]
      value[1]: Colon[10,11] value=":"
      value[2]: Ident[11,18] value="checked"
      value[3]: Whitespace[18,19] value=" "
      value[4]: Delim[19,20] value="~"
      value[5]: Whitespace[20,21] value=" "
      value[6]: Hash[21,26] value="play" id name[22,26]
      value[7]: Colon[26,27] value=":"
      value[8]: Ident[27,34] value="checked"
      value[9]: Whitespace[34,35] value=" "
      value[10]: Delim[35,36] value="~"
      value[11]: Whitespace[36,37] value=" "
      value[12]: Hash[37,40] value="c1" id name[38,40]
      value[13]: Colon[40,41] value=":"
      value[14]: Ident[41,48] value="checked"
      value[15]: Comma[48,49] value=","
      value[16]: Whitespace[49,50] value=" "
      value[17]: Hash[50,53] value="p1" id name[51,53]
      value[18]: Colon[53,54] value=":"
      value[19]: Ident[54,61] value="checked"
      value[20]: Whitespace[61,62] value=" "
      value[21]: Delim[62,63] value="~"
      value[22]: Whitespace[63,64] value=" "
      value[23]: Hash[64,69] value="play" id name[65,69]
      value[24]: Colon[69,70] value=":"
      value[25]: Ident[70,77] value="checked"
      value[26]: Whitespace[77,78] value=" "
      value[27]: Delim[78,79] value="~"
      value[28]: Whitespace[79,80] value=" "
      value[29]: Hash[80,83] value="c2" id name[81,83]
      value[30]: Colon[83,84] value=":"
      value[31]: Ident[84,91] value="checked"
      value[32]: Comma[91,92] value=","
      value[33]: Whitespace[92,93] value=" "
      value[34]: Hash[93,96] value="p2" id name[94,96]
      value[35]: Colon[96,97] value=":"
      value[36]: Ident[97,104] value="checked"
      value[37]: Whitespace[104,105] value=" "
      value[38]: Delim[105,106] value="~"
      value[39]: Whitespace[106,107] value=" "
      value[40]: Hash[107,112] value="play" id name[108,112]
      value[41]: Colon[112,113] value=":"
      value[42]: Ident[113,120] value="checked"
      value[43]: Whitespace[120,121] value=" "
      value[44]: Delim[121,122] value="~"
      value[45]: Whitespace[122,123] value=" "
      value[46]: Hash[123,126] value="cO" id name[124,126]
      value[47]: Colon[126,127] value=":"
      value[48]: Ident[127,134] value="checked"
    prelude[2]: Whitespace[135,136] value=" "
    prelude[3]: Delim[136,137] value="~"
    prelude[4]: Whitespace[137,138] value=" "
    prelude[5]: Hash[138,145] value="result" id name[139,145]
    prelude[6]: Whitespace[145,146] value=" "
    prelude[7]: Delim[146,147] value=">"
    prelude[8]: Whitespace[147,148] value="\n"
    prelude[9]: Hash[148,150] value="c" id name[149,150]
    prelude[10]: Whitespace[150,151] value=" "
    declarations: Declaration[153,167] name="display" name[153,160] value[162,167]
      value: Ident[162,167] value="block"
  rules[1]: QualifiedRule[172,241] block[220,241]
    prelude[0]: Colon[172,173] value=":"
    prelude[1]: Function[173,204] name="where" name[173,178]
      value[0]: Ident[179,181] value="ol"
      value[1]: Comma[181,182] value=","
      value[2]: Whitespace[182,183] value=" "
      value[3]: Ident[183,185] value="ul"
      value[4]: Comma[185,186] value=","
      value[5]: Whitespace[186,187] value=" "
      value[6]: Ident[187,191] value="menu"
      value[7]: Colon[191,192] value=":"
      value[8]: Ident[192,203] value="unsupported"
    prelude[2]: Whitespace[204,205] value=" "
    prelude[3]: Colon[205,206] value=":"
    prelude[4]: Function[206,219] name="where" name[206,211]
      value[0]: Ident[212,214] value="ol"
      value[1]: Comma[214,215] value=","
      value[2]: Whitespace[215,216] value=" "
      value[3]: Ident[216,218] value="ul"
    prelude[5]: Whitespace[219,220] value=" "
    declarations: Declaration[226,238] name="color" name[226,231] value[233,238]
      value: Ident[233,238] value="green"
  rules[2]: QualifiedRule[243,335] block[276,335]
    prelude[0]: Colon[243,244] value=":"
    prelude[1]: Function[244,257] name="where" name[244,249]
      value[0]: Ident[250,252] value="ol"
      value[1]: Comma[252,253] value=","
      value[2]: Whitespace[253,254] value=" "
      value[3]: Ident[254,256] value="ul"
    prelude[2]: Whitespace[257,258] value=" "
    prelude[3]: Colon[258,259] value=":"
    prelude[4]: Function[259,272] name="where" name[259,264]
      value[0]: Ident[265,267] value="ol"
      value[1]: Comma[267,268] value=","
      value[2]: Whitespace[268,269] value=" "
      value[3]: Ident[269,271] value="ul"
    prelude[5]: Whitespace[272,273] value=" "
    prelude[6]: Ident[273,275] value="ol"
    prelude[7]: Whitespace[275,276] value=" "
    declarations[0]: Declaration[282,310] name="list-style-type" name[282,297] value[299,310]
      value: Ident[299,310] value="lower-greek"
    declarations[1]: Declaration[316,332] name="color" name[316,321] value[323,332]
      value: Ident[323,332] value="chocolate"
  rules[3]: QualifiedRule[337,417] block[400,417]
    prelude[0]: Colon[337,338] value=":"
    prelude[1]: Function[338,397] name="is" name[338,340]
      value[0]: Ident[341,348] value="section"
      value[1]: Delim[348,349] value="."
      value[2]: Ident[349,359] value="is-styling"
      value[3]: Comma[359,360] value=","
      value[4]: Whitespace[360,361] value=" "
      value[5]: Ident[361,366] value="aside"
      value[6]: Delim[366,367] value="."
      value[7]: Ident[367,377] value="is-styling"
      value[8]: Comma[377,378] value=","
      value[9]: Whitespace[378,379] value=" "
      value[10]: Ident[379,385] value="footer"
      value[11]: Delim[385,386] value="."
      value[12]: Ident[386,396] value="is-styling"
    prelude[2]: Whitespace[397,398] value=" "
    prelude[3]: Ident[398,399] value="a"
    prelude[4]: Whitespace[399,400] value=" "
    declarations: Declaration[404,414] name="color" name[404,409] value[411,414]
      value: Ident[411,414] value="red"
  rules[4]: QualifiedRule[419,514] block[494,514]
    prelude[0]: Colon[419,420] value=":"
    prelude[1]: Function[420,491] name="where" name[420,425]
      value[0]: Ident[426,433] value="section"
      value[1]: Delim[433,434] value="."
      value[2]: Ident[434,447] value="where-styling"
      value[3]: Comma[447,448] value=","
      value[4]: Whitespace[448,449] value=" "
      value[5]: Ident[449,454] value="aside"
      value[6]: Delim[454,455] value="."
      value[7]: Ident[455,468] value="where-styling"
      value[8]: Comma[468,469] value=","
      value[9]: Whitespace[469,470] value=" "
      value[10]: Ident[470,476] value="footer"
      value[11]: Delim[476,477] value="."
      value[12]: Ident[477,490] value="where-styling"
    prelude[2]: Whitespace[491,492] value=" "
    prelude[3]: Ident[492,493] value="a"
    prelude[4]: Whitespace[493,494] value=" "
    declarations: Declaration[498,511] name="color" name[498,503] value[505,511]
      value: Ident[505,511] value="orange"
```

## prints {"mode":"beautify"}: code

```
:where(
    #p0:checked ~ #play:checked ~ #c1:checked,
    #p1:checked ~ #play:checked ~ #c2:checked,
    #p2:checked ~ #play:checked ~ #cO:checked
  )
  ~ #result
  > #c {
  display: block;
}

:where(ol, ul, menu:unsupported) :where(ol, ul) {
  color: green;
}

:where(ol, ul) :where(ol, ul) ol {
  list-style-type: lower-greek;
  color: chocolate;
}

:is(section.is-styling, aside.is-styling, footer.is-styling) a {
  color: red;
}

:where(section.where-styling, aside.where-styling, footer.where-styling) a {
  color: orange;
}

```

## prints {"mode":"minify"}: code

```
:where(#p0:checked~#play:checked~#c1:checked,#p1:checked~#play:checked~#c2:checked,#p2:checked~#play:checked~#cO:checked)~#result>#c{display:block}:where(ol,ul,menu:unsupported) :where(ol,ul){color:green}:where(ol,ul) :where(ol,ul) ol{color:#d2691e;list-style-type:lower-greek}:is(section.is-styling,aside.is-styling,footer.is-styling) a{color:red}:where(section.where-styling,aside.where-styling,footer.where-styling) a{color:orange}
```

## prints {"mode":"copy"}: code

```
:where(#p0:checked ~ #play:checked ~ #c1:checked, #p1:checked ~ #play:checked ~ #c2:checked, #p2:checked ~ #play:checked ~ #cO:checked) ~ #result >
#c { display: block; }

:where(ol, ul, menu:unsupported) :where(ol, ul) {
    color: green;
}

:where(ol, ul) :where(ol, ul) ol {
    list-style-type: lower-greek;
    color: chocolate;
}

:is(section.is-styling, aside.is-styling, footer.is-styling) a {
  color: red;
}

:where(section.where-styling, aside.where-styling, footer.where-styling) a {
  color: orange;
}

```
