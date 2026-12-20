## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,18] colon[18,19] whitespace[19,20] function[20,36|20,35] ident[36,38] whitespace[38,39] ident[39,42] whitespace[42,43] ident[43,49] whitespace[49,50] ident[50,53] comma[53,54] whitespace[54,55] ident[55,58] comma[58,59] whitespace[59,60] ident[60,63] right-parenthesis[63,64] semicolon[64,65] whitespace[65,70] ident[70,80] colon[80,81] whitespace[81,82] function[82,98|82,97] ident[98,100] whitespace[100,101] ident[101,104] whitespace[104,105] ident[105,111] whitespace[111,112] ident[112,115] comma[115,116] whitespace[116,117] ident[117,120] comma[120,121] whitespace[121,122] ident[122,125] right-parenthesis[125,126] semicolon[126,127] whitespace[127,132] ident[132,142] colon[142,143] whitespace[143,144] function[144,159|144,158] ident[159,161] whitespace[161,162] ident[162,165] whitespace[165,166] ident[166,172] whitespace[172,173] ident[173,176] comma[176,177] whitespace[177,178] ident[178,181] comma[181,182] whitespace[182,183] ident[183,186] right-parenthesis[186,187] semicolon[187,188] whitespace[188,193] ident[193,203] colon[203,204] whitespace[204,205] function[205,231|205,230] ident[231,233] whitespace[233,234] ident[234,237] whitespace[237,238] ident[238,244] whitespace[244,245] ident[245,248] comma[248,249] whitespace[249,250] ident[250,253] comma[253,254] whitespace[254,255] ident[255,258] whitespace[258,259] dimension[259,263|259,261|261,263]integer right-parenthesis[263,264] semicolon[264,265] whitespace[265,270] ident[270,280] colon[280,281] whitespace[281,282] function[282,308|282,307] ident[308,310] whitespace[310,311] ident[311,314] whitespace[314,315] ident[315,321] whitespace[321,322] ident[322,325] comma[325,326] whitespace[326,327] ident[327,330] comma[330,331] whitespace[331,332] ident[332,335] whitespace[335,336] dimension[336,340|336,338|338,340]integer right-parenthesis[340,341] semicolon[341,342] whitespace[342,347] ident[347,357] colon[357,358] whitespace[358,359] function[359,384|359,383] ident[384,386] whitespace[386,387] ident[387,390] whitespace[390,391] ident[391,397] whitespace[397,398] ident[398,401] comma[401,402] whitespace[402,403] ident[403,406] whitespace[406,407] percentage[407,409|407,408]integer comma[409,410] whitespace[410,411] ident[411,417] whitespace[417,418] percentage[418,421|418,420]integer comma[421,422] whitespace[422,423] ident[423,426] whitespace[426,427] percentage[427,430|427,429]integer right-parenthesis[430,431] semicolon[431,432] whitespace[432,436] right-curly-bracket[436,437] end=437
```

## parses: tree

```
Stylesheet[0,437]
  rules: QualifiedRule[0,437] block[2,437]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,64] name="background" name[8,18] value[20,64]
      value: Function[20,64] name="linear-gradient" name[20,35]
        value[0]: Ident[36,38] value="in"
        value[1]: Whitespace[38,39] value=" "
        value[2]: Ident[39,42] value="hsl"
        value[3]: Whitespace[42,43] value=" "
        value[4]: Ident[43,49] value="longer"
        value[5]: Whitespace[49,50] value=" "
        value[6]: Ident[50,53] value="hue"
        value[7]: Comma[53,54] value=","
        value[8]: Whitespace[54,55] value=" "
        value[9]: Ident[55,58] value="red"
        value[10]: Comma[58,59] value=","
        value[11]: Whitespace[59,60] value=" "
        value[12]: Ident[60,63] value="red"
    declarations[1]: Declaration[70,126] name="background" name[70,80] value[82,126]
      value: Function[82,126] name="radial-gradient" name[82,97]
        value[0]: Ident[98,100] value="in"
        value[1]: Whitespace[100,101] value=" "
        value[2]: Ident[101,104] value="hsl"
        value[3]: Whitespace[104,105] value=" "
        value[4]: Ident[105,111] value="longer"
        value[5]: Whitespace[111,112] value=" "
        value[6]: Ident[112,115] value="hue"
        value[7]: Comma[115,116] value=","
        value[8]: Whitespace[116,117] value=" "
        value[9]: Ident[117,120] value="red"
        value[10]: Comma[120,121] value=","
        value[11]: Whitespace[121,122] value=" "
        value[12]: Ident[122,125] value="red"
    declarations[2]: Declaration[132,187] name="background" name[132,142] value[144,187]
      value: Function[144,187] name="conic-gradient" name[144,158]
        value[0]: Ident[159,161] value="in"
        value[1]: Whitespace[161,162] value=" "
        value[2]: Ident[162,165] value="hsl"
        value[3]: Whitespace[165,166] value=" "
        value[4]: Ident[166,172] value="longer"
        value[5]: Whitespace[172,173] value=" "
        value[6]: Ident[173,176] value="hue"
        value[7]: Comma[176,177] value=","
        value[8]: Whitespace[177,178] value=" "
        value[9]: Ident[178,181] value="red"
        value[10]: Comma[181,182] value=","
        value[11]: Whitespace[182,183] value=" "
        value[12]: Ident[183,186] value="red"
    declarations[3]: Declaration[193,264] name="background" name[193,203] value[205,264]
      value: Function[205,264] name="repeating-linear-gradient" name[205,230]
        value[0]: Ident[231,233] value="in"
        value[1]: Whitespace[233,234] value=" "
        value[2]: Ident[234,237] value="hsl"
        value[3]: Whitespace[237,238] value=" "
        value[4]: Ident[238,244] value="longer"
        value[5]: Whitespace[244,245] value=" "
        value[6]: Ident[245,248] value="hue"
        value[7]: Comma[248,249] value=","
        value[8]: Whitespace[249,250] value=" "
        value[9]: Ident[250,253] value="red"
        value[10]: Comma[253,254] value=","
        value[11]: Whitespace[254,255] value=" "
        value[12]: Ident[255,258] value="red"
        value[13]: Whitespace[258,259] value=" "
        value[14]: Dimension[259,263] name="px" value=50 integer name[261,263] value[259,261]
    declarations[4]: Declaration[270,341] name="background" name[270,280] value[282,341]
      value: Function[282,341] name="repeating-radial-gradient" name[282,307]
        value[0]: Ident[308,310] value="in"
        value[1]: Whitespace[310,311] value=" "
        value[2]: Ident[311,314] value="hsl"
        value[3]: Whitespace[314,315] value=" "
        value[4]: Ident[315,321] value="longer"
        value[5]: Whitespace[321,322] value=" "
        value[6]: Ident[322,325] value="hue"
        value[7]: Comma[325,326] value=","
        value[8]: Whitespace[326,327] value=" "
        value[9]: Ident[327,330] value="red"
        value[10]: Comma[330,331] value=","
        value[11]: Whitespace[331,332] value=" "
        value[12]: Ident[332,335] value="red"
        value[13]: Whitespace[335,336] value=" "
        value[14]: Dimension[336,340] name="px" value=50 integer name[338,340] value[336,338]
    declarations[5]: Declaration[347,431] name="background" name[347,357] value[359,431]
      value: Function[359,431] name="repeating-conic-gradient" name[359,383]
        value[0]: Ident[384,386] value="in"
        value[1]: Whitespace[386,387] value=" "
        value[2]: Ident[387,390] value="hsl"
        value[3]: Whitespace[390,391] value=" "
        value[4]: Ident[391,397] value="longer"
        value[5]: Whitespace[397,398] value=" "
        value[6]: Ident[398,401] value="hue"
        value[7]: Comma[401,402] value=","
        value[8]: Whitespace[402,403] value=" "
        value[9]: Ident[403,406] value="red"
        value[10]: Whitespace[406,407] value=" "
        value[11]: Percentage[407,409] value=0 integer value[407,408]
        value[12]: Comma[409,410] value=","
        value[13]: Whitespace[410,411] value=" "
        value[14]: Ident[411,417] value="yellow"
        value[15]: Whitespace[417,418] value=" "
        value[16]: Percentage[418,421] value=15 integer value[418,420]
        value[17]: Comma[421,422] value=","
        value[18]: Whitespace[422,423] value=" "
        value[19]: Ident[423,426] value="red"
        value[20]: Whitespace[426,427] value=" "
        value[21]: Percentage[427,430] value=33 integer value[427,429]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(in hsl longer hue, red, red);
  background: radial-gradient(in hsl longer hue, red, red);
  background: conic-gradient(in hsl longer hue, red, red);
  background: repeating-linear-gradient(in hsl longer hue, red, red 50px);
  background: repeating-radial-gradient(in hsl longer hue, red, red 50px);
  background: repeating-conic-gradient(
    in hsl longer hue,
    red 0%,
    yellow 15%,
    red 33%
  );
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(in hsl longer hue,red,red);background:radial-gradient(in hsl longer hue,red,red);background:conic-gradient(in hsl longer hue,red,red);background:repeating-linear-gradient(in hsl longer hue,red,red 50px);background:repeating-radial-gradient(in hsl longer hue,red,red 50px);background:repeating-conic-gradient(in hsl longer hue,red 0%,#ff0 15%,red 33%)}
```

## prints {"mode":"copy"}: code

```
a {
				background: linear-gradient(in hsl longer hue, red, red);
				background: radial-gradient(in hsl longer hue, red, red);
				background: conic-gradient(in hsl longer hue, red, red);
				background: repeating-linear-gradient(in hsl longer hue, red, red 50px);
				background: repeating-radial-gradient(in hsl longer hue, red, red 50px);
				background: repeating-conic-gradient(in hsl longer hue, red 0%, yellow 15%, red 33%);
			}
```
