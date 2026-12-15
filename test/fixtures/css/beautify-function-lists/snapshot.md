## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,15] colon[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] ident[20,25] whitespace[25,26] function[26,31|26,30] number[31,32]integer comma[32,33] number[33,34]integer comma[34,35] number[35,36]integer comma[36,37] number[37,40]number right-parenthesis[40,41] semicolon[41,42] whitespace[42,43] ident[43,53] colon[53,54] function[54,70|54,69] ident[70,72] whitespace[72,73] ident[73,79] whitespace[79,80] ident[80,85] comma[85,86] ident[86,91] comma[91,92] function[92,97|92,96] number[97,98]integer comma[98,99] percentage[99,101|99,100]integer comma[101,102] percentage[102,106|102,105]integer comma[106,107] number[107,110]number right-parenthesis[110,111] right-parenthesis[111,112] semicolon[112,113] whitespace[113,114] right-curly-bracket[114,115] whitespace[115,116] delim[116,117] ident[117,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,134] colon[134,135] function[135,151|135,150] ident[151,153] whitespace[153,154] ident[154,159] comma[159,160] function[160,165|160,164] number[165,168]integer comma[168,169] whitespace[169,170] number[170,173]integer comma[173,174] whitespace[174,175] number[175,178]integer comma[178,179] whitespace[179,180] number[180,183]number right-parenthesis[183,184] whitespace[184,185] percentage[185,188|185,187]integer comma[188,189] function[189,194|189,193] number[194,197]integer comma[197,198] whitespace[198,199] number[199,202]integer comma[202,203] whitespace[203,204] number[204,207]integer comma[207,208] whitespace[208,209] number[209,213]number right-parenthesis[213,214] whitespace[214,215] percentage[215,218|215,217]integer comma[218,219] ident[219,230] whitespace[230,231] percentage[231,235|231,234]integer right-parenthesis[235,236] semicolon[236,237] whitespace[237,238] right-curly-bracket[238,239] whitespace[239,240] delim[240,241] ident[241,245] whitespace[245,246] left-curly-bracket[246,247] whitespace[247,248] ident[248,257] colon[257,258] function[258,266|258,265] number[266,267]integer whitespace[267,268] function[268,273|268,272] percentage[273,277|273,276]integer whitespace[277,278] delim[278,279] whitespace[279,280] dimension[280,283|280,281|281,283]integer right-parenthesis[283,284] comma[284,285] whitespace[285,287] percentage[287,291|287,290]integer whitespace[291,292] percentage[292,296|292,295]integer right-parenthesis[296,297] semicolon[297,298] whitespace[298,299] right-curly-bracket[299,300] whitespace[300,301] delim[301,302] ident[302,306] whitespace[306,307] left-curly-bracket[307,308] whitespace[308,309] ident[309,313] colon[313,314] ident[314,320] whitespace[320,321] number[321,324]integer whitespace[324,325] dimension[325,332|325,330|330,332]number delim[332,333] number[333,336]number whitespace[336,337] string[337,345|338,344] comma[345,346] ident[346,356] semicolon[356,357] whitespace[357,358] right-curly-bracket[358,359] whitespace[359,360] delim[360,361] ident[361,367] whitespace[367,368] left-curly-bracket[368,369] whitespace[369,370] ident[370,377] colon[377,378] function[378,383|378,382] number[383,384]integer comma[384,385] number[385,386]integer comma[386,387] number[387,388]integer comma[388,389] number[389,392]number right-parenthesis[392,393] semicolon[393,394] whitespace[394,395] ident[395,400] colon[400,401] function[401,405|401,404] ident[405,412] comma[412,413] function[413,418|413,417] number[418,419]integer comma[419,420] number[420,421]integer comma[421,422] number[422,423]integer comma[423,424] number[424,427]number right-parenthesis[427,428] right-parenthesis[428,429] semicolon[429,430] whitespace[430,431] ident[431,436] colon[436,437] function[437,444|437,443] ident[444,445] comma[445,446] ident[446,447] right-parenthesis[447,448] semicolon[448,449] whitespace[449,450] right-curly-bracket[450,451] whitespace[451,452] end=452
```

## parses: tree

```
Stylesheet[0,452]
  rules[0]: QualifiedRule[0,115] block[7,115]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="color"
    prelude[2]: Whitespace[6,7] value=" "
    declarations[0]: Declaration[9,41] name="border" name[9,15] value[16,41]
      value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,25] value="solid"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Function[26,41] name="rgba" name[26,30]
        value[0]: Number[31,32] value=0 integer value[31,32]
        value[1]: Comma[32,33] value=","
        value[2]: Number[33,34] value=0 integer value[33,34]
        value[3]: Comma[34,35] value=","
        value[4]: Number[35,36] value=0 integer value[35,36]
        value[5]: Comma[36,37] value=","
        value[6]: Number[37,40] value=0.3 value[37,40]
    declarations[1]: Declaration[43,112] name="background" name[43,53] value[54,112]
      value: Function[54,112] name="linear-gradient" name[54,69]
        value[0]: Ident[70,72] value="to"
        value[1]: Whitespace[72,73] value=" "
        value[2]: Ident[73,79] value="bottom"
        value[3]: Whitespace[79,80] value=" "
        value[4]: Ident[80,85] value="right"
        value[5]: Comma[85,86] value=","
        value[6]: Ident[86,91] value="white"
        value[7]: Comma[91,92] value=","
        value[8]: Function[92,111] name="hsla" name[92,96]
          value[0]: Number[97,98] value=0 integer value[97,98]
          value[1]: Comma[98,99] value=","
          value[2]: Percentage[99,101] value=0 integer value[99,100]
          value[3]: Comma[101,102] value=","
          value[4]: Percentage[102,106] value=100 integer value[102,105]
          value[5]: Comma[106,107] value=","
          value[6]: Number[107,110] value=0.8 value[107,110]
  rules[1]: QualifiedRule[116,239] block[122,239]
    prelude[0]: Delim[116,117] value="."
    prelude[1]: Ident[117,121] value="long"
    prelude[2]: Whitespace[121,122] value=" "
    declarations: Declaration[124,236] name="background" name[124,134] value[135,236]
      value: Function[135,236] name="linear-gradient" name[135,150]
        value[0]: Ident[151,153] value="to"
        value[1]: Whitespace[153,154] value=" "
        value[2]: Ident[154,159] value="right"
        value[3]: Comma[159,160] value=","
        value[4]: Function[160,184] name="rgba" name[160,164]
          value[0]: Number[165,168] value=100 integer value[165,168]
          value[1]: Comma[168,169] value=","
          value[2]: Whitespace[169,170] value=" "
          value[3]: Number[170,173] value=120 integer value[170,173]
          value[4]: Comma[173,174] value=","
          value[5]: Whitespace[174,175] value=" "
          value[6]: Number[175,178] value=140 integer value[175,178]
          value[7]: Comma[178,179] value=","
          value[8]: Whitespace[179,180] value=" "
          value[9]: Number[180,183] value=0.5 value[180,183]
        value[5]: Whitespace[184,185] value=" "
        value[6]: Percentage[185,188] value=25 integer value[185,187]
        value[7]: Comma[188,189] value=","
        value[8]: Function[189,214] name="rgba" name[189,193]
          value[0]: Number[194,197] value=150 integer value[194,197]
          value[1]: Comma[197,198] value=","
          value[2]: Whitespace[198,199] value=" "
          value[3]: Number[199,202] value=170 integer value[199,202]
          value[4]: Comma[202,203] value=","
          value[5]: Whitespace[203,204] value=" "
          value[6]: Number[204,207] value=190 integer value[204,207]
          value[7]: Comma[207,208] value=","
          value[8]: Whitespace[208,209] value=" "
          value[9]: Number[209,213] value=0.75 value[209,213]
        value[9]: Whitespace[214,215] value=" "
        value[10]: Percentage[215,218] value=50 integer value[215,217]
        value[11]: Comma[218,219] value=","
        value[12]: Ident[219,230] value="transparent"
        value[13]: Whitespace[230,231] value=" "
        value[14]: Percentage[231,235] value=100 integer value[231,234]
  rules[2]: QualifiedRule[240,300] block[246,300]
    prelude[0]: Delim[240,241] value="."
    prelude[1]: Ident[241,245] value="rows"
    prelude[2]: Whitespace[245,246] value=" "
    declarations: Declaration[248,297] name="clip-path" name[248,257] value[258,297]
      value: Function[258,297] name="polygon" name[258,265]
        value[0]: Number[266,267] value=0 integer value[266,267]
        value[1]: Whitespace[267,268] value=" "
        value[2]: Function[268,284] name="calc" name[268,272]
          value[0]: Percentage[273,277] value=100 integer value[273,276]
          value[1]: Whitespace[277,278] value=" "
          value[2]: Delim[278,279] value="-"
          value[3]: Whitespace[279,280] value=" "
          value[4]: Dimension[280,283] name="px" value=1 integer name[281,283] value[280,281]
        value[3]: Comma[284,285] value=","
        value[4]: Whitespace[285,287] value="\n\n"
        value[5]: Percentage[287,291] value=100 integer value[287,290]
        value[6]: Whitespace[291,292] value=" "
        value[7]: Percentage[292,296] value=100 integer value[292,295]
  rules[3]: QualifiedRule[301,359] block[307,359]
    prelude[0]: Delim[301,302] value="."
    prelude[1]: Ident[302,306] value="font"
    prelude[2]: Whitespace[306,307] value=" "
    declarations: Declaration[309,356] name="font" name[309,313] value[314,356]
      value[0]: Ident[314,320] value="normal"
      value[1]: Whitespace[320,321] value=" "
      value[2]: Number[321,324] value=300 integer value[321,324]
      value[3]: Whitespace[324,325] value=" "
      value[4]: Dimension[325,332] name="em" value=0.875 name[330,332] value[325,330]
      value[5]: Delim[332,333] value="/"
      value[6]: Number[333,336] value=1.3 value[333,336]
      value[7]: Whitespace[336,337] value=" "
      value[8]: String[337,345] value="myfont" value[338,344]
      value[9]: Comma[345,346] value=","
      value[10]: Ident[346,356] value="sans-serif"
  rules[4]: QualifiedRule[360,451] block[368,451]
    prelude[0]: Delim[360,361] value="."
    prelude[1]: Ident[361,367] value="opaque"
    prelude[2]: Whitespace[367,368] value=" "
    declarations[0]: Declaration[370,393] name="--color" name[370,377] value[378,393]
      value: Function[378,393] name="rgba" name[378,382]
        value[0]: Number[383,384] value=0 integer value[383,384]
        value[1]: Comma[384,385] value=","
        value[2]: Number[385,386] value=0 integer value[385,386]
        value[3]: Comma[386,387] value=","
        value[4]: Number[387,388] value=0 integer value[387,388]
        value[5]: Comma[388,389] value=","
        value[6]: Number[389,392] value=0.3 value[389,392]
    declarations[1]: Declaration[395,429] name="color" name[395,400] value[401,429]
      value: Function[401,429] name="var" name[401,404]
        value[0]: Ident[405,412] value="--color"
        value[1]: Comma[412,413] value=","
        value[2]: Function[413,428] name="rgba" name[413,417]
          value[0]: Number[418,419] value=0 integer value[418,419]
          value[1]: Comma[419,420] value=","
          value[2]: Number[420,421] value=0 integer value[420,421]
          value[3]: Comma[421,422] value=","
          value[4]: Number[422,423] value=0 integer value[422,423]
          value[5]: Comma[423,424] value=","
          value[6]: Number[424,427] value=0.3 value[424,427]
    declarations[2]: Declaration[431,448] name="width" name[431,436] value[437,448]
      value: Function[437,448] name="future" name[437,443]
        value[0]: Ident[444,445] value="a"
        value[1]: Comma[445,446] value=","
        value[2]: Ident[446,447] value="b"
```

## prints {"mode":"beautify"}: code

```
.color {
  border: 1px solid rgba(0, 0, 0, 0.3);
  background: linear-gradient(to bottom right, white, hsla(0, 0%, 100%, 0.8));
}
.long {
  background: linear-gradient(
    to right,
    rgba(100, 120, 140, 0.5) 25%,
    rgba(150, 170, 190, 0.75) 50%,
    transparent 100%
  );
}
.rows {
  clip-path: polygon(
    0 calc(100% - 1px),

    100% 100%
  );
}
.font {
  font:
    normal 300 0.875em/1.3 "myfont",
    sans-serif;
}
.opaque {
  --color: rgba(0, 0, 0, 0.3);
  color: var(--color, rgba(0, 0, 0, 0.3));
  width: future(a, b);
}

```

## prints {"mode":"minify"}: code

```
.color{background:linear-gradient(to bottom right,#fff,hsla(0,0%,100%,.8));border:1px solid#0000004d}.long{background:linear-gradient(90deg,#64788c80 25%,#96aabebf 50%,#0000)}.rows{clip-path:polygon(0 calc(100% - 1px),100% 100%)}.font{font:300 .875em/1.3 myfont,sans-serif}.opaque{--color:rgba(0,0,0,0.3);color:var(--color,#0000004d);width:future(a,b)}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
.color {
    border: 1px solid rgba(
            0,
            0,
            0,
            0.3
        );
    background: linear-gradient(
        to bottom right,
        white,
        hsla(0, 0%, 100%, 0.8)
    );
}
.long {
    background: linear-gradient(
        to right,
        rgba(100, 120, 140, 0.5) 25%,
        rgba(150, 170, 190, 0.75) 50%,
        transparent 100%
    );
}
.rows {
    clip-path: polygon(
        0 calc(100% - 1px),

        100% 100%
    );
}
.font {
    font:
        normal 300 0.875em/1.3 "myfont",
        sans-serif;
}
.opaque {
    --color: rgba(0, 0, 0, 0.3);
    color: var(
        --color,
        rgba(0, 0, 0, 0.3)
    );
    width: future(a, b);
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.color{background:linear-gradient(to bottom right,#fff,hsla(0,0%,100%,.8));border:1px solid#0000004d}.long{background:linear-gradient(90deg,#64788c80 25%,#96aabebf 50%,#0000)}.rows{clip-path:polygon(0 calc(100% - 1px),100% 100%)}.font{font:300 .875em/1.3 myfont,sans-serif}.opaque{--color:rgba(0,0,0,0.3);color:var(--color,#0000004d);width:future(a,b)}
```

## prints {"mode":"copy"}: code

```
.color { border:1px solid rgba(0,0,0,0.3); background:linear-gradient(to bottom right,white,hsla(0,0%,100%,0.8)); }
.long { background:linear-gradient(to right,rgba(100, 120, 140, 0.5) 25%,rgba(150, 170, 190, 0.75) 50%,transparent 100%); }
.rows { clip-path:polygon(0 calc(100% - 1px),

100% 100%); }
.font { font:normal 300 0.875em/1.3 "myfont",sans-serif; }
.opaque { --color:rgba(0,0,0,0.3); color:var(--color,rgba(0,0,0,0.3)); width:future(a,b); }

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
.color {
  border: 1px solid rgba(0, 0, 0, 0.3);
  background: linear-gradient(
    to bottom right,
    white,
    hsla(0, 0%, 100%, 0.8)
  );
}
.long {
  background: linear-gradient(
    to right,
    rgba(100, 120, 140, 0.5) 25%,
    rgba(150, 170, 190, 0.75) 50%,
    transparent 100%
  );
}
.rows {
  clip-path: polygon(
    0 calc(100% - 1px),

    100% 100%
  );
}
.font {
  font:
    normal 300 0.875em/1.3 "myfont",
    sans-serif;
}
.opaque {
  --color: rgba(0, 0, 0, 0.3);
  color: var(
    --color,
    rgba(0, 0, 0, 0.3)
  );
  width: future(a, b);
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
.color {
  border: 1px solid rgba(0, 0, 0, 0.3);
  background: linear-gradient(to bottom right, white, hsla(0, 0%, 100%, 0.8));
}
.long {
  background: linear-gradient(to right, rgba(100, 120, 140, 0.5) 25%, rgba(150, 170, 190, 0.75) 50%, transparent 100%);
}
.rows {
  clip-path: polygon(
    0 calc(100% - 1px),

    100% 100%
  );
}
.font {
  font:
    normal 300 0.875em/1.3 "myfont",
    sans-serif;
}
.opaque {
  --color: rgba(0, 0, 0, 0.3);
  color: var(--color, rgba(0, 0, 0, 0.3));
  width: future(a, b);
}

```
