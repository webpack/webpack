## tokenizes: tokens

```
ident[0,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] ident[8,18] colon[18,19] whitespace[19,20] url[20,65|26,62] whitespace[65,66] right-curly-bracket[66,67] whitespace[67,69] ident[69,78] whitespace[78,79] ident[79,83] delim[83,84] ident[84,89] whitespace[89,90] ident[90,94] hash[94,98|95,98]# whitespace[98,99] left-curly-bracket[99,100] whitespace[100,102] ident[102,112] colon[112,113] whitespace[113,116] function[116,120|116,119] whitespace[120,122] string[122,174|123,173] whitespace[174,177] right-parenthesis[177,178] whitespace[178,181] function[181,185|181,184] string[185,223|186,222] right-parenthesis[223,224] semicolon[224,225] whitespace[225,226] right-curly-bracket[226,227] whitespace[227,229] ident[229,232] whitespace[232,233] left-curly-bracket[233,234] whitespace[234,236] ident[236,241] colon[241,242] whitespace[242,243] ident[243,246] semicolon[246,247] whitespace[247,249] ident[249,253] colon[253,254] function[254,272|254,271] string[272,281|273,280] dimension[281,283|281,282|282,283]integer right-parenthesis[283,284] semicolon[284,285] whitespace[285,286] right-curly-bracket[286,287] whitespace[287,289] ident[289,292] whitespace[292,293] left-curly-bracket[293,294] whitespace[294,296] ident[296,301] colon[301,302] whitespace[302,303] ident[303,306] semicolon[306,307] whitespace[307,309] ident[309,313] colon[313,314] function[314,318|314,317] string[318,327|319,326] right-parenthesis[327,328] semicolon[328,329] whitespace[329,330] right-curly-bracket[330,331] whitespace[331,333] ident[333,336] whitespace[336,337] left-curly-bracket[337,338] whitespace[338,340] ident[340,345] colon[345,346] whitespace[346,347] ident[347,350] semicolon[350,351] whitespace[351,353] ident[353,357] colon[357,358] url[358,370|362,369] semicolon[370,371] whitespace[371,372] right-curly-bracket[372,373] whitespace[373,374] end=374
```

## parses: tree

```
Stylesheet[0,374]
  rules[0]: QualifiedRule[0,67] block[5,67]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Whitespace[4,5] value=" "
    declarations: Declaration[8,66] name="background" name[8,18] value[20,65]
      value: Url[20,65] value="https://example�.comimage.png" value[26,62]
  rules[1]: QualifiedRule[69,227] block[99,227]
    prelude[0]: Ident[69,78] value="--element"
    prelude[1]: Whitespace[78,79] value=" "
    prelude[2]: Ident[79,83] value="name"
    prelude[3]: Delim[83,84] value="."
    prelude[4]: Ident[84,89] value="class"
    prelude[5]: Whitespace[89,90] value=" "
    prelude[6]: Ident[90,94] value="name"
    prelude[7]: Hash[94,98] value="_id" id name[95,98]
    prelude[8]: Whitespace[98,99] value=" "
    declarations: Declaration[102,224] name="background" name[102,112] value[116,224]
      value[0]: Function[116,178] name="url" name[116,119]
        value[0]: Whitespace[120,122] value="  "
        value[1]: String[122,174] value="https://example.com/some url \"with\" 'spaces'.png" value[123,173]
        value[2]: Whitespace[174,177] value="   "
      value[1]: Whitespace[178,181] value="\n\t\t"
      value[2]: Function[181,224] name="url" name[181,184]
        value: String[185,223] value="https://example.com/'\"quotes\"'.png" value[186,222]
  rules[2]: QualifiedRule[229,287] block[233,287]
    prelude[0]: Ident[229,232] value="div"
    prelude[1]: Whitespace[232,233] value=" "
    declarations[0]: Declaration[236,246] name="color" name[236,241] value[243,246]
      value: Ident[243,246] value="red"
    declarations[1]: Declaration[249,284] name="a200" name[249,253] value[254,284]
      value: Function[254,284] name="-webkit-image-set" name[254,271]
        value[0]: String[272,281] value="img.png" value[273,280]
        value[1]: Dimension[281,283] name="x" value=1 integer name[282,283] value[281,282]
  rules[3]: QualifiedRule[289,331] block[293,331]
    prelude[0]: Ident[289,292] value="div"
    prelude[1]: Whitespace[292,293] value=" "
    declarations[0]: Declaration[296,306] name="color" name[296,301] value[303,306]
      value: Ident[303,306] value="red"
    declarations[1]: Declaration[309,328] name="a201" name[309,313] value[314,328]
      value: Function[314,328] name="url" name[314,317]
        value: String[318,327] value="img.png" value[319,326]
  rules[4]: QualifiedRule[333,373] block[337,373]
    prelude[0]: Ident[333,336] value="div"
    prelude[1]: Whitespace[336,337] value=" "
    declarations[0]: Declaration[340,350] name="color" name[340,345] value[347,350]
      value: Ident[347,350] value="red"
    declarations[1]: Declaration[353,370] name="a202" name[353,357] value[358,370]
      value: Url[358,370] value="img.png" value[362,369]
```

## prints {"mode":"beautify"}: code

```
body {
  background: url(https://example\2f4a8f.com\image.png);
}

--element name.class name#_id {
  background: url("https://example.com/some url \"with\" 'spaces'.png")
    url("https://example.com/'\"quotes\"'.png");
}

div {
  color: red;
  a200: -webkit-image-set("img.png" 1x);
}

div {
  color: red;
  a201: url("img.png");
}

div {
  color: red;
  a202: url(img.png);
}

```

## prints {"mode":"minify"}: code

```
body{background:url(https://example\2f4a8f.com\image.png)}--element name.class name#_id{background:url("https://example.com/some url \"with\" 'spaces'.png")url('https://example.com/\'"quotes"\'.png')}div{a200:-webkit-image-set("img.png"1x);a201:url(img.png);color:red;a202:url(img.png)}
```

## prints {"mode":"copy"}: code

```
body {
	background: url(
	https://example\2f4a8f.com\image.png
	)
}

--element name.class name#_id {
	background:
		url(  "https://example.com/some url \"with\" 'spaces'.png"   )
		url('https://example.com/\'"quotes"\'.png');
}

div {
	color: red;
	a200:-webkit-image-set("img.png"1x);
}

div {
	color: red;
	a201:url("img.png");
}

div {
	color: red;
	a202:url(img.png);
}

```
