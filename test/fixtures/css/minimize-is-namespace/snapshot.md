## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] url[11,42|15,41] semicolon[42,43] whitespace[43,44] at-keyword[44,54|45,54] whitespace[54,55] ident[55,59] whitespace[59,60] url[60,93|64,92] semicolon[93,94] whitespace[94,96] colon[96,97] function[97,100|97,99] delim[100,101] delim[101,102] delim[102,103] right-parenthesis[103,104] whitespace[104,105] left-curly-bracket[105,106] whitespace[106,108] ident[108,113] colon[113,114] whitespace[114,115] ident[115,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,123] colon[123,124] function[124,127|124,126] ident[127,131] delim[131,132] delim[132,133] right-parenthesis[133,134] whitespace[134,135] left-curly-bracket[135,136] whitespace[136,138] ident[138,154] colon[154,155] whitespace[155,156] ident[156,160] semicolon[160,161] whitespace[161,162] right-curly-bracket[162,163] whitespace[163,165] colon[165,166] function[166,169|166,168] delim[169,170] delim[170,171] right-parenthesis[171,172] whitespace[172,173] left-curly-bracket[173,174] whitespace[174,176] ident[176,183] colon[183,184] whitespace[184,185] number[185,188]number semicolon[188,189] whitespace[189,190] right-curly-bracket[190,191] whitespace[191,193] colon[193,194] function[194,197|194,196] delim[197,198] delim[198,199] ident[199,203] right-parenthesis[203,204] whitespace[204,205] left-curly-bracket[205,206] whitespace[206,208] ident[208,212] colon[212,213] whitespace[213,214] ident[214,219] semicolon[219,220] whitespace[220,221] right-curly-bracket[221,222] whitespace[222,224] delim[224,225] delim[225,226] delim[226,227] colon[227,228] function[228,232|228,231] colon[232,233] function[233,236|233,235] delim[236,237] delim[237,238] delim[238,239] right-parenthesis[239,240] right-parenthesis[240,241] whitespace[241,242] left-curly-bracket[242,243] whitespace[243,245] ident[245,257] colon[257,258] whitespace[258,259] dimension[259,262|259,260|260,262]integer semicolon[262,263] whitespace[263,264] right-curly-bracket[264,265] whitespace[265,267] colon[267,268] function[268,271|268,270] delim[271,272] ident[272,276] right-parenthesis[276,277] whitespace[277,278] left-curly-bracket[278,279] whitespace[279,281] ident[281,287] colon[287,288] whitespace[288,289] ident[289,293] semicolon[293,294] whitespace[294,295] right-curly-bracket[295,296] whitespace[296,298] colon[298,299] function[299,302|299,301] left-square-bracket[302,303] ident[303,307] delim[307,308] delim[308,309] ident[309,311] right-square-bracket[311,312] right-parenthesis[312,313] whitespace[313,314] left-curly-bracket[314,315] whitespace[315,317] ident[317,329] colon[329,330] whitespace[330,331] dimension[331,334|331,332|332,334]integer semicolon[334,335] whitespace[335,336] right-curly-bracket[336,337] whitespace[337,338] end=338
```

## parses: tree

```
Stylesheet[0,338]
  rules[0]: AtRule[0,42] name="namespace" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Url[11,42] value="http://www.w3.org/2000/svg" value[15,41]
  rules[1]: AtRule[44,93] name="namespace" name[45,54]
    prelude[0]: Whitespace[54,55] value=" "
    prelude[1]: Ident[55,59] value="html"
    prelude[2]: Whitespace[59,60] value=" "
    prelude[3]: Url[60,93] value="http://www.w3.org/1999/xhtml" value[64,92]
  rules[2]: QualifiedRule[96,121] block[105,121]
    prelude[0]: Colon[96,97] value=":"
    prelude[1]: Function[97,104] name="is" name[97,99]
      value[0]: Delim[100,101] value="*"
      value[1]: Delim[101,102] value="|"
      value[2]: Delim[102,103] value="*"
    prelude[2]: Whitespace[104,105] value=" "
    declarations: Declaration[108,118] name="color" name[108,113] value[115,118]
      value: Ident[115,118] value="red"
  rules[3]: QualifiedRule[123,163] block[135,163]
    prelude[0]: Colon[123,124] value=":"
    prelude[1]: Function[124,134] name="is" name[124,126]
      value[0]: Ident[127,131] value="html"
      value[1]: Delim[131,132] value="|"
      value[2]: Delim[132,133] value="*"
    prelude[2]: Whitespace[134,135] value=" "
    declarations: Declaration[138,160] name="background-color" name[138,154] value[156,160]
      value: Ident[156,160] value="blue"
  rules[4]: QualifiedRule[165,191] block[173,191]
    prelude[0]: Colon[165,166] value=":"
    prelude[1]: Function[166,172] name="is" name[166,168]
      value[0]: Delim[169,170] value="|"
      value[1]: Delim[170,171] value="*"
    prelude[2]: Whitespace[172,173] value=" "
    declarations: Declaration[176,188] name="opacity" name[176,183] value[185,188]
      value: Number[185,188] value=0.5 value[185,188]
  rules[5]: QualifiedRule[193,222] block[205,222]
    prelude[0]: Colon[193,194] value=":"
    prelude[1]: Function[194,204] name="is" name[194,196]
      value[0]: Delim[197,198] value="*"
      value[1]: Delim[198,199] value="|"
      value[2]: Ident[199,203] value="rect"
    prelude[2]: Whitespace[204,205] value=" "
    declarations: Declaration[208,219] name="fill" name[208,212] value[214,219]
      value: Ident[214,219] value="green"
  rules[6]: QualifiedRule[224,265] block[242,265]
    prelude[0]: Delim[224,225] value="*"
    prelude[1]: Delim[225,226] value="|"
    prelude[2]: Delim[226,227] value="*"
    prelude[3]: Colon[227,228] value=":"
    prelude[4]: Function[228,241] name="not" name[228,231]
      value[0]: Colon[232,233] value=":"
      value[1]: Function[233,240] name="is" name[233,235]
        value[0]: Delim[236,237] value="*"
        value[1]: Delim[237,238] value="|"
        value[2]: Delim[238,239] value="*"
    prelude[5]: Whitespace[241,242] value=" "
    declarations: Declaration[245,262] name="border-width" name[245,257] value[259,262]
      value: Dimension[259,262] name="px" value=1 integer name[260,262] value[259,260]
  rules[7]: QualifiedRule[267,296] block[278,296]
    prelude[0]: Colon[267,268] value=":"
    prelude[1]: Function[268,277] name="is" name[268,270]
      value[0]: Delim[271,272] value="."
      value[1]: Ident[272,276] value="safe"
    prelude[2]: Whitespace[277,278] value=" "
    declarations: Declaration[281,293] name="stroke" name[281,287] value[289,293]
      value: Ident[289,293] value="blue"
  rules[8]: QualifiedRule[298,337] block[314,337]
    prelude[0]: Colon[298,299] value=":"
    prelude[1]: Function[299,313] name="is" name[299,301]
      value: SimpleBlock[302,312] value="["
        value[0]: Ident[303,307] value="lang"
        value[1]: Delim[307,308] value="|"
        value[2]: Delim[308,309] value="="
        value[3]: Ident[309,311] value="en"
    prelude[2]: Whitespace[313,314] value=" "
    declarations: Declaration[317,334] name="stroke-width" name[317,329] value[331,334]
      value: Dimension[331,334] name="px" value=2 integer name[332,334] value[331,332]
```

## prints {"mode":"minify"}: code

```
@namespace url(http://www.w3.org/2000/svg);@namespace html url(http://www.w3.org/1999/xhtml);:is(*|*){color:red}:is(html|*){background-color:blue}:is(|*){opacity:.5}:is(*|rect){fill:green}*|*:not(:is(*|*)){border-width:1px}.safe{stroke:blue}[lang|=en]{stroke-width:2}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false}: code

```
@namespace url(http://www.w3.org/2000/svg);@namespace html url(http://www.w3.org/1999/xhtml);:is(*|*){color:red}:is(html|*){background-color:blue}:is(|*){opacity:.5}:is(*|rect){fill:green}*|*:not(:is(*|*)){border-width:1px}.safe{stroke:blue}[lang|=en]{stroke-width:2}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["@namespace url(http://www.w3.org/2000/svg);\n@namespace html url(http://www.w3.org/1999/xhtml);\n\n:is(*|*) {\n\tcolor: red;\n}\n\n:is(html|*) {\n\tbackground-color: blue;\n}\n\n:is(|*) {\n\topacity: 0.5;\n}\n\n:is(*|rect) {\n\tfill: green;\n}\n\n*|*:not(:is(*|*)) {\n\tborder-width: 1px;\n}\n\n:is(.safe) {\n\tstroke: blue;\n}\n\n:is([lang|=en]) {\n\tstroke-width: 2px;\n}\n"],"names":[],"mappings":"AAAA,2CACA,kDAEA,mBAIA,kCAIA,mBAIA,uBAIA,mCAIA,kBAIA"}
```
