## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] at-keyword[8,14|9,14] whitespace[14,15] delim[15,16] left-parenthesis[16,17] ident[17,22] right-parenthesis[22,23] ident[23,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,35] at-keyword[35,48|36,48] whitespace[48,49] ident[49,53] whitespace[53,54] delim[54,55] ident[55,62] comma[62,63] whitespace[63,64] delim[64,65] ident[65,70] colon[70,71] whitespace[71,72] ident[72,76] whitespace[76,77] left-curly-bracket[77,78] whitespace[78,83] delim[83,84] ident[84,88] delim[88,89] ident[89,92] delim[92,93] left-parenthesis[93,94] ident[94,101] right-parenthesis[101,102] whitespace[102,103] left-curly-bracket[103,104] whitespace[104,113] ident[113,118] colon[118,119] whitespace[119,120] delim[120,121] ident[121,126] semicolon[126,127] whitespace[127,136] at-keyword[136,150|137,150] semicolon[150,151] whitespace[151,156] right-curly-bracket[156,157] whitespace[157,162] delim[162,163] ident[163,167] delim[167,168] ident[168,171] delim[171,172] left-parenthesis[172,173] ident[173,180] right-parenthesis[180,181] colon[181,182] ident[182,187] whitespace[187,188] left-curly-bracket[188,189] whitespace[189,197] ident[197,202] colon[202,203] whitespace[203,204] ident[204,209] semicolon[209,210] whitespace[210,218] ident[218,228] colon[228,229] whitespace[229,230] delim[230,231] ident[231,236] semicolon[236,237] whitespace[237,241] right-curly-bracket[241,242] whitespace[242,243] right-curly-bracket[243,244] whitespace[244,246] at-keyword[246,252|247,252] whitespace[252,253] ident[253,257] whitespace[257,258] ident[258,265] whitespace[265,266] left-curly-bracket[266,267] whitespace[267,272] ident[272,282] colon[282,283] whitespace[283,284] url[284,296|288,295] semicolon[296,297] whitespace[297,298] right-curly-bracket[298,299] whitespace[299,300] at-keyword[300,306|301,306] whitespace[306,307] ident[307,311] whitespace[311,312] ident[312,319] comma[319,320] whitespace[320,321] ident[321,324] whitespace[324,325] left-curly-bracket[325,326] whitespace[326,331] ident[331,341] colon[341,342] whitespace[342,343] url[343,359|347,358] semicolon[359,360] whitespace[360,361] right-curly-bracket[361,362] whitespace[362,364] delim[364,365] ident[365,371] whitespace[371,372] left-curly-bracket[372,373] whitespace[373,378] at-keyword[378,384|379,384] whitespace[384,385] ident[385,389] whitespace[389,390] ident[390,396] semicolon[396,397] whitespace[397,398] right-curly-bracket[398,399] whitespace[399,401] ident[401,402] whitespace[402,403] left-curly-bracket[403,404] whitespace[404,409] ident[409,414] colon[414,415] whitespace[415,416] ident[416,421] semicolon[421,422] whitespace[422,427] at-keyword[427,433|428,433] whitespace[433,434] ident[434,440] whitespace[440,441] left-curly-bracket[441,442] whitespace[442,451] at-keyword[451,457|452,457] whitespace[457,458] ident[458,463] semicolon[463,464] whitespace[464,469] right-curly-bracket[469,470] whitespace[470,471] right-curly-bracket[471,472] whitespace[472,473] end=473
```

## parses: tree

```
Stylesheet[0,473]
  rules[0]: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[8,30] name="mixin" name[9,14]
      prelude[0]: Whitespace[14,15] value=" "
      prelude[1]: Delim[15,16] value="$"
      prelude[2]: SimpleBlock[16,23] value="("
        value: Ident[17,22] value="theme"
      prelude[3]: Ident[23,30] value="-colors"
  rules[1]: AtRule[35,244] name="define-mixin" name[36,48] block[77,244]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: Ident[49,53] value="icon"
    prelude[2]: Whitespace[53,54] value=" "
    prelude[3]: Delim[54,55] value="$"
    prelude[4]: Ident[55,62] value="network"
    prelude[5]: Comma[62,63] value=","
    prelude[6]: Whitespace[63,64] value=" "
    prelude[7]: Delim[64,65] value="$"
    prelude[8]: Ident[65,70] value="color"
    prelude[9]: Colon[70,71] value=":"
    prelude[10]: Whitespace[71,72] value=" "
    prelude[11]: Ident[72,76] value="blue"
    prelude[12]: Whitespace[76,77] value=" "
    rules[0]: QualifiedRule[83,157] block[103,157]
      prelude[0]: Delim[83,84] value="."
      prelude[1]: Ident[84,88] value="icon"
      prelude[2]: Delim[88,89] value="."
      prelude[3]: Ident[89,92] value="is-"
      prelude[4]: Delim[92,93] value="$"
      prelude[5]: SimpleBlock[93,102] value="("
        value: Ident[94,101] value="network"
      prelude[6]: Whitespace[102,103] value=" "
      declarations: Declaration[113,126] name="color" name[113,118] value[120,126]
        value[0]: Delim[120,121] value="$"
        value[1]: Ident[121,126] value="color"
      rules: AtRule[136,150] name="mixin-content" name[137,150]
    rules[1]: QualifiedRule[162,242] block[188,242]
      prelude[0]: Delim[162,163] value="."
      prelude[1]: Ident[163,167] value="icon"
      prelude[2]: Delim[167,168] value="."
      prelude[3]: Ident[168,171] value="is-"
      prelude[4]: Delim[171,172] value="$"
      prelude[5]: SimpleBlock[172,181] value="("
        value: Ident[173,180] value="network"
      prelude[6]: Colon[181,182] value=":"
      prelude[7]: Ident[182,187] value="hover"
      prelude[8]: Whitespace[187,188] value=" "
      declarations[0]: Declaration[197,209] name="color" name[197,202] value[204,209]
        value: Ident[204,209] value="white"
      declarations[1]: Declaration[218,236] name="background" name[218,228] value[230,236]
        value[0]: Delim[230,231] value="$"
        value[1]: Ident[231,236] value="color"
  rules[2]: AtRule[246,299] name="mixin" name[247,252] block[266,299]
    prelude[0]: Whitespace[252,253] value=" "
    prelude[1]: Ident[253,257] value="icon"
    prelude[2]: Whitespace[257,258] value=" "
    prelude[3]: Ident[258,265] value="twitter"
    prelude[4]: Whitespace[265,266] value=" "
    declarations: Declaration[272,296] name="background" name[272,282] value[284,296]
      value: Url[284,296] value="twt.png" value[288,295]
  rules[3]: AtRule[300,362] name="mixin" name[301,306] block[325,362]
    prelude[0]: Whitespace[306,307] value=" "
    prelude[1]: Ident[307,311] value="icon"
    prelude[2]: Whitespace[311,312] value=" "
    prelude[3]: Ident[312,319] value="youtube"
    prelude[4]: Comma[319,320] value=","
    prelude[5]: Whitespace[320,321] value=" "
    prelude[6]: Ident[321,324] value="red"
    prelude[7]: Whitespace[324,325] value=" "
    declarations: Declaration[331,359] name="background" name[331,341] value[343,359]
      value: Url[343,359] value="youtube.png" value[347,358]
  rules[4]: QualifiedRule[364,399] block[372,399]
    prelude[0]: Delim[364,365] value="."
    prelude[1]: Ident[365,371] value="search"
    prelude[2]: Whitespace[371,372] value=" "
    rules: AtRule[378,396] name="mixin" name[379,384]
      prelude[0]: Whitespace[384,385] value=" "
      prelude[1]: Ident[385,389] value="icon"
      prelude[2]: Whitespace[389,390] value=" "
      prelude[3]: Ident[390,396] value="search"
  rules[5]: QualifiedRule[401,472] block[403,472]
    prelude[0]: Ident[401,402] value="a"
    prelude[1]: Whitespace[402,403] value=" "
    declarations: Declaration[409,421] name="color" name[409,414] value[416,421]
      value: Ident[416,421] value="black"
    rules: AtRule[427,470] name="mixin" name[428,433] block[441,470]
      prelude[0]: Whitespace[433,434] value=" "
      prelude[1]: Ident[434,440] value="parent"
      prelude[2]: Whitespace[440,441] value=" "
      rules: AtRule[451,463] name="mixin" name[452,457]
        prelude[0]: Whitespace[457,458] value=" "
        prelude[1]: Ident[458,463] value="child"
```

## prints {"mode":"beautify"}: code

```
a {
  @mixin $(theme)-colors;
}

@define-mixin icon $network, $color: blue {
  .icon.is-$(network) {
    color: $color;
    @mixin-content;
  }
  .icon.is-$(network):hover {
    color: white;
    background: $color;
  }
}

@mixin icon twitter {
  background: url(twt.png);
}
@mixin icon youtube, red {
  background: url(youtube.png);
}

.search {
  @mixin icon search;
}

a {
  color: black;
  @mixin parent {
    @mixin child;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@mixin $(theme)-colors}@define-mixin icon $network,$color: blue{.icon.is-$(network){color:$color;@mixin-content}.icon.is-$(network):hover{color:#fff;background:$color}}@mixin icon twitter{background:url(twt.png)}@mixin icon youtube,red{background:url(youtube.png)}.search{@mixin icon search}a{color:#000;@mixin parent{@mixin child}}
```

## prints {"mode":"copy"}: code

```
a {
    @mixin $(theme)-colors;
}

@define-mixin icon $network, $color: blue {
    .icon.is-$(network) {
        color: $color;
        @mixin-content;
    }
    .icon.is-$(network):hover {
       color: white;
       background: $color;
   }
}

@mixin icon twitter {
    background: url(twt.png);
}
@mixin icon youtube, red {
    background: url(youtube.png);
}

.search {
    @mixin icon search;
}

a {
    color: black;
    @mixin parent {
        @mixin child;
    }
}

```
