## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] function[11,16|11,15] ident[16,25] whitespace[25,26] ident[26,28] comma[28,29] number[29,31]integer right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] ident[34,40] colon[40,41] function[41,46|41,45] ident[46,55] whitespace[55,56] ident[56,58] comma[58,59] number[59,62]number right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] ident[65,72] colon[72,73] function[73,78|73,77] ident[78,87] whitespace[87,88] ident[88,90] comma[90,91] whitespace[91,92] dimension[92,96|92,94|94,96]number right-parenthesis[96,97] semicolon[97,98] whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] delim[101,102] ident[102,103] whitespace[103,104] left-curly-bracket[104,105] whitespace[105,106] ident[106,113] colon[113,114] function[114,119|114,118] ident[119,128] right-parenthesis[128,129] semicolon[129,130] whitespace[130,131] ident[131,136] colon[136,137] function[137,142|137,141] ident[142,151] whitespace[151,152] function[152,157|152,156] delim[157,158] ident[158,164] delim[164,165] right-parenthesis[165,166] comma[166,167] whitespace[167,168] dimension[168,172|168,170|170,172]number right-parenthesis[172,173] semicolon[173,174] whitespace[174,175] ident[175,181] colon[181,182] function[182,187|182,186] ident[187,196] whitespace[196,197] delim[197,198] comma[198,199] percentage[199,202|199,201]integer right-parenthesis[202,203] semicolon[203,204] whitespace[204,205] right-curly-bracket[205,206] whitespace[206,207] delim[207,208] ident[208,216] whitespace[216,217] left-curly-bracket[217,218] whitespace[218,219] ident[219,224] colon[224,225] function[225,230|225,229] ident[230,239] whitespace[239,240] comment[240,250|242,248|240,242]/* whitespace[250,251] ident[251,253] comma[253,254] comment[254,268|256,266|254,256]/* dimension[268,272|268,270|270,272]number right-parenthesis[272,273] semicolon[273,274] whitespace[274,275] right-curly-bracket[275,276] whitespace[276,277] delim[277,278] ident[278,284] whitespace[284,285] left-curly-bracket[285,286] whitespace[286,287] ident[287,294] colon[294,295] function[295,300|295,299] ident[300,309] whitespace[309,310] ident[310,312] comma[312,313] number[313,316]number right-parenthesis[316,317] semicolon[317,318] whitespace[318,319] ident[319,324] colon[324,325] function[325,329|325,328] ident[329,336] comma[336,337] function[337,342|337,341] ident[342,351] whitespace[351,352] ident[352,354] comma[354,355] number[355,358]number right-parenthesis[358,359] right-parenthesis[359,360] semicolon[360,361] whitespace[361,362] right-curly-bracket[362,363] whitespace[363,364] delim[364,365] ident[365,374] whitespace[374,375] left-curly-bracket[375,376] whitespace[376,377] ident[377,382] colon[382,383] function[383,388|383,387] comma[388,389] whitespace[389,390] number[390,393]number right-parenthesis[393,394] semicolon[394,395] whitespace[395,396] ident[396,402] colon[402,403] function[403,408|403,407] ident[408,417] whitespace[417,418] ident[418,420] whitespace[420,421] ident[421,423] comma[423,424] number[424,427]number right-parenthesis[427,428] semicolon[428,429] whitespace[429,430] right-curly-bracket[430,431] whitespace[431,432] delim[432,433] ident[433,438] whitespace[438,439] left-curly-bracket[439,440] whitespace[440,441] ident[441,446] colon[446,447] function[447,452|447,451] ident[452,461] whitespace[461,462] ident[462,464] comma[464,465] number[465,468]number right-parenthesis[468,469] semicolon[469,470] whitespace[470,471] ident[471,477] colon[477,478] function[478,483|478,482] ident[483,492] whitespace[492,493] ident[493,495] comma[495,496] number[496,499]number right-parenthesis[499,500] semicolon[500,501] whitespace[501,502] ident[502,509] colon[509,510] function[510,515|510,514] ident[515,524] whitespace[524,525] ident[525,535] comma[535,536] number[536,540]number right-parenthesis[540,541] semicolon[541,542] whitespace[542,543] ident[543,550] colon[550,551] function[551,556|551,555] ident[556,565] whitespace[565,566] ident[566,568] comma[568,569] right-parenthesis[569,570] semicolon[570,571] whitespace[571,572] right-curly-bracket[572,573] whitespace[573,574] end=574
```

## parses: tree

```
Stylesheet[0,574]
  rules[0]: QualifiedRule[0,100] block[3,100]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,32] name="width" name[5,10] value[11,32]
      value: Function[11,32] name="attr" name[11,15]
        value[0]: Ident[16,25] value="data-size"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Ident[26,28] value="em"
        value[3]: Comma[28,29] value=","
        value[4]: Number[29,31] value=20 integer value[29,31]
    declarations[1]: Declaration[34,63] name="height" name[34,40] value[41,63]
      value: Function[41,63] name="attr" name[41,45]
        value[0]: Ident[46,55] value="data-size"
        value[1]: Whitespace[55,56] value=" "
        value[2]: Ident[56,58] value="em"
        value[3]: Comma[58,59] value=","
        value[4]: Number[59,62] value=0.01 value[59,62]
    declarations[2]: Declaration[65,97] name="padding" name[65,72] value[73,97]
      value: Function[73,97] name="attr" name[73,77]
        value[0]: Ident[78,87] value="data-size"
        value[1]: Whitespace[87,88] value=" "
        value[2]: Ident[88,90] value="px"
        value[3]: Comma[90,91] value=","
        value[4]: Whitespace[91,92] value=" "
        value[5]: Dimension[92,96] name="px" value=0.5 name[94,96] value[92,94]
  rules[1]: QualifiedRule[101,206] block[104,206]
    prelude[0]: Delim[101,102] value="."
    prelude[1]: Ident[102,103] value="b"
    prelude[2]: Whitespace[103,104] value=" "
    declarations[0]: Declaration[106,129] name="content" name[106,113] value[114,129]
      value: Function[114,129] name="attr" name[114,118]
        value: Ident[119,128] value="data-name"
    declarations[1]: Declaration[131,173] name="width" name[131,136] value[137,173]
      value: Function[137,173] name="attr" name[137,141]
        value[0]: Ident[142,151] value="data-size"
        value[1]: Whitespace[151,152] value=" "
        value[2]: Function[152,166] name="type" name[152,156]
          value[0]: Delim[157,158] value="<"
          value[1]: Ident[158,164] value="length"
          value[2]: Delim[164,165] value=">"
        value[3]: Comma[166,167] value=","
        value[4]: Whitespace[167,168] value=" "
        value[5]: Dimension[168,172] name="px" value=0.5 name[170,172] value[168,170]
    declarations[2]: Declaration[175,203] name="height" name[175,181] value[182,203]
      value: Function[182,203] name="attr" name[182,186]
        value[0]: Ident[187,196] value="data-size"
        value[1]: Whitespace[196,197] value=" "
        value[2]: Delim[197,198] value="%"
        value[3]: Comma[198,199] value=","
        value[4]: Percentage[199,202] value=50 integer value[199,201]
  rules[2]: QualifiedRule[207,276] block[217,276]
    prelude[0]: Delim[207,208] value="."
    prelude[1]: Ident[208,216] value="comments"
    prelude[2]: Whitespace[216,217] value=" "
    declarations: Declaration[219,273] name="width" name[219,224] value[225,273]
      value: Function[225,273] name="attr" name[225,229]
        value[0]: Ident[230,239] value="data-size"
        value[1]: Whitespace[239,240] value=" "
        value[2]: Whitespace[250,251] value=" "
        value[3]: Ident[251,253] value="em"
        value[4]: Comma[253,254] value=","
        value[5]: Dimension[268,272] name="px" value=0.5 name[270,272] value[268,270]
  rules[3]: QualifiedRule[277,363] block[285,363]
    prelude[0]: Delim[277,278] value="."
    prelude[1]: Ident[278,284] value="opaque"
    prelude[2]: Whitespace[284,285] value=" "
    declarations[0]: Declaration[287,317] name="--value" name[287,294] value[295,317]
      value: Function[295,317] name="attr" name[295,299]
        value[0]: Ident[300,309] value="data-size"
        value[1]: Whitespace[309,310] value=" "
        value[2]: Ident[310,312] value="em"
        value[3]: Comma[312,313] value=","
        value[4]: Number[313,316] value=0.01 value[313,316]
    declarations[1]: Declaration[319,360] name="width" name[319,324] value[325,360]
      value: Function[325,360] name="var" name[325,328]
        value[0]: Ident[329,336] value="--value"
        value[1]: Comma[336,337] value=","
        value[2]: Function[337,359] name="attr" name[337,341]
          value[0]: Ident[342,351] value="data-size"
          value[1]: Whitespace[351,352] value=" "
          value[2]: Ident[352,354] value="em"
          value[3]: Comma[354,355] value=","
          value[4]: Number[355,358] value=0.01 value[355,358]
  rules[4]: QualifiedRule[364,431] block[375,431]
    prelude[0]: Delim[364,365] value="."
    prelude[1]: Ident[365,374] value="malformed"
    prelude[2]: Whitespace[374,375] value=" "
    declarations[0]: Declaration[377,394] name="width" name[377,382] value[383,394]
      value: Function[383,394] name="attr" name[383,387]
        value[0]: Comma[388,389] value=","
        value[1]: Whitespace[389,390] value=" "
        value[2]: Number[390,393] value=0.01 value[390,393]
    declarations[1]: Declaration[396,428] name="height" name[396,402] value[403,428]
      value: Function[403,428] name="attr" name[403,407]
        value[0]: Ident[408,417] value="data-size"
        value[1]: Whitespace[417,418] value=" "
        value[2]: Ident[418,420] value="em"
        value[3]: Whitespace[420,421] value=" "
        value[4]: Ident[421,423] value="em"
        value[5]: Comma[423,424] value=","
        value[6]: Number[424,427] value=0.01 value[424,427]
  rules[5]: QualifiedRule[432,573] block[439,573]
    prelude[0]: Delim[432,433] value="."
    prelude[1]: Ident[433,438] value="kinds"
    prelude[2]: Whitespace[438,439] value=" "
    declarations[0]: Declaration[441,469] name="width" name[441,446] value[447,469]
      value: Function[447,469] name="attr" name[447,451]
        value[0]: Ident[452,461] value="data-size"
        value[1]: Whitespace[461,462] value=" "
        value[2]: Ident[462,464] value="em"
        value[3]: Comma[464,465] value=","
        value[4]: Number[465,468] value=1 value[465,468]
    declarations[1]: Declaration[471,500] name="height" name[471,477] value[478,500]
      value: Function[478,500] name="attr" name[478,482]
        value[0]: Ident[483,492] value="data-size"
        value[1]: Whitespace[492,493] value=" "
        value[2]: Ident[493,495] value="em"
        value[3]: Comma[495,496] value=","
        value[4]: Number[496,499] value=10 value[496,499]
    declarations[2]: Declaration[502,541] name="content" name[502,509] value[510,541]
      value: Function[510,541] name="attr" name[510,514]
        value[0]: Ident[515,524] value="data-name"
        value[1]: Whitespace[524,525] value=" "
        value[2]: Ident[525,535] value="raw-string"
        value[3]: Comma[535,536] value=","
        value[4]: Number[536,540] value=1 value[536,540]
    declarations[3]: Declaration[543,570] name="padding" name[543,550] value[551,570]
      value: Function[551,570] name="attr" name[551,555]
        value[0]: Ident[556,565] value="data-size"
        value[1]: Whitespace[565,566] value=" "
        value[2]: Ident[566,568] value="em"
        value[3]: Comma[568,569] value=","
```

## prints {"mode":"beautify"}: code

```
.a {
  width: attr(data-size em, 20);
  height: attr(data-size em, 0.01);
  padding: attr(data-size px, 0.5px);
}
.b {
  content: attr(data-name);
  width: attr(data-size type(<length>), .5px);
  height: attr(data-size %, 50%);
}
.comments {
  width: attr(data-size /* UNIT */ em, /* FALLBACK */ .5px);
}
.opaque {
  --value: attr(data-size em, .01);
  width: var(--value, attr(data-size em, .01));
}
.malformed {
  width: attr(, .01);
  height: attr(data-size em em, .01);
}
.kinds {
  width: attr(data-size em, 1.0);
  height: attr(data-size em, 1e1);
  content: attr(data-name raw-string, 1.0);
  padding: attr(data-size em,);
}

```

## prints {"mode":"minify"}: code

```
.a{width:attr(data-size em,20);height:attr(data-size em,.01);padding:attr(data-size px,.5px)}.b{content:attr(data-name);width:attr(data-size type(<length>),.5px);height:attr(data-size %,50%)}.comments{width:attr(data-size em,.5px)}.opaque{--value:attr(data-size em,.01);width:var(--value,attr(data-size em,.01))}.malformed{width:attr(,.01);height:attr(data-size em em,.01)}.kinds{content:attr(data-name raw-string,1);width:attr(data-size em,1);height:attr(data-size em,10);padding:attr(data-size em,)}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
.a {
    width: attr(data-size em, 20);
    height: attr(data-size em, 0.01);
    padding: attr(data-size px, 0.5px);
}
.b {
    content: attr(data-name);
    width: attr(
        data-size type(<length>),
        .5px
    );
    height: attr(data-size %, 50%);
}
.comments {
    width: attr(
        data-size /* UNIT */ em,
        /* FALLBACK */ .5px
    );
}
.opaque {
    --value: attr(data-size em, .01);
    width: var(
        --value,
        attr(data-size em, .01)
    );
}
.malformed {
    width: attr(, .01);
    height: attr(data-size em em, .01);
}
.kinds {
    width: attr(data-size em, 1.0);
    height: attr(data-size em, 1e1);
    content: attr(
        data-name raw-string,
        1.0
    );
    padding: attr(data-size em,);
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.a {
  width: attr(data-size em, 20);
  height: attr(data-size em, 0.01);
  padding: attr(data-size px, 0.5px);
}
.b {
  content: attr(data-name);
  width: attr(data-size type(<length>), .5px);
  height: attr(data-size %, 50%);
}
.comments {
  width: attr(data-size em, 0.5px);
}
.opaque {
  --value: attr(data-size em, .01);
  width: var(--value, attr(data-size em, .01));
}
.malformed {
  width: attr(, .01);
  height: attr(data-size em em, .01);
}
.kinds {
  width: attr(data-size em, 1.0);
  height: attr(data-size em, 1e1);
  content: attr(data-name raw-string, 1.0);
  padding: attr(data-size em,);
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
.a{width:attr(data-size em,20);height:attr(data-size em,.01);padding:attr(data-size px,.5px)}.b{content:attr(data-name);width:attr(data-size type(<length>),.5px);height:attr(data-size %,50%)}.comments{width:attr(data-size em,.5px)}.opaque{--value:attr(data-size em,.01);width:var(--value,attr(data-size em,.01))}.malformed{width:attr(,.01);height:attr(data-size em em,.01)}.kinds{content:attr(data-name raw-string,1);width:attr(data-size em,1);height:attr(data-size em,10);padding:attr(data-size em,)}
```

## prints {"mode":"copy"}: code

```
.a { width:attr(data-size em,20); height:attr(data-size em,.01); padding:attr(data-size px, .5px); }
.b { content:attr(data-name); width:attr(data-size type(<length>), .5px); height:attr(data-size %,50%); }
.comments { width:attr(data-size /* UNIT */ em,/* FALLBACK */.5px); }
.opaque { --value:attr(data-size em,.01); width:var(--value,attr(data-size em,.01)); }
.malformed { width:attr(, .01); height:attr(data-size em em,.01); }
.kinds { width:attr(data-size em,1.0); height:attr(data-size em,1e1); content:attr(data-name raw-string,1.00); padding:attr(data-size em,); }

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
.a {
  width: attr(data-size em, 20);
  height: attr(data-size em, 0.01);
  padding: attr(data-size px, 0.5px);
}
.b {
  content: attr(data-name);
  width: attr(
    data-size type(<length>),
    .5px
  );
  height: attr(data-size %, 50%);
}
.comments {
  width: attr(
    data-size /* UNIT */ em,
    /* FALLBACK */ .5px
  );
}
.opaque {
  --value: attr(data-size em, .01);
  width: var(
    --value,
    attr(data-size em, .01)
  );
}
.malformed {
  width: attr(, .01);
  height: attr(data-size em em, .01);
}
.kinds {
  width: attr(data-size em, 1.0);
  height: attr(data-size em, 1e1);
  content: attr(
    data-name raw-string,
    1.0
  );
  padding: attr(data-size em,);
}

```
