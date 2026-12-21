## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] whitespace[36,37] at-keyword[37,43|38,43] whitespace[43,44] ident[44,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,63] colon[63,64] whitespace[64,65] ident[65,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,73] at-keyword[73,82|74,82] whitespace[82,83] left-parenthesis[83,84] ident[84,91] colon[91,92] whitespace[92,93] ident[93,97] right-parenthesis[97,98] whitespace[98,99] left-curly-bracket[99,100] whitespace[100,103] ident[103,104] whitespace[104,105] left-curly-bracket[105,106] whitespace[106,107] ident[107,112] colon[112,113] whitespace[113,114] ident[114,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,123] right-curly-bracket[123,124] whitespace[124,125] right-curly-bracket[125,126] whitespace[126,127] at-keyword[127,137|128,137] whitespace[137,138] ident[138,139] whitespace[139,140] left-parenthesis[140,141] ident[141,150] colon[150,151] whitespace[151,152] dimension[152,155|152,153|153,155]integer right-parenthesis[155,156] whitespace[156,157] left-curly-bracket[157,158] whitespace[158,160] ident[160,161] whitespace[161,162] left-curly-bracket[162,163] whitespace[163,164] ident[164,169] colon[169,170] whitespace[170,171] ident[171,176] semicolon[176,177] whitespace[177,178] right-curly-bracket[178,179] whitespace[179,180] right-curly-bracket[180,181] whitespace[181,182] at-keyword[182,188|183,188] whitespace[188,189] left-parenthesis[189,190] delim[190,191] ident[191,192] right-parenthesis[192,193] whitespace[193,194] left-curly-bracket[194,195] whitespace[195,197] ident[197,198] whitespace[198,199] left-curly-bracket[199,200] whitespace[200,201] ident[201,206] colon[206,207] whitespace[207,208] ident[208,213] semicolon[213,214] whitespace[214,215] right-curly-bracket[215,216] whitespace[216,217] right-curly-bracket[217,218] whitespace[218,219] at-keyword[219,234|220,234] whitespace[234,235] left-curly-bracket[235,236] whitespace[236,238] ident[238,239] whitespace[239,240] left-curly-bracket[240,241] whitespace[241,242] ident[242,249] colon[249,250] whitespace[250,251] number[251,252]integer semicolon[252,253] whitespace[253,254] right-curly-bracket[254,255] whitespace[255,256] right-curly-bracket[256,257] whitespace[257,258] ident[258,259] whitespace[259,260] left-curly-bracket[260,261] whitespace[261,263] ident[263,268] colon[268,269] whitespace[269,270] ident[270,273] semicolon[273,274] whitespace[274,276] delim[276,277] colon[277,278] ident[278,283] whitespace[283,284] left-curly-bracket[284,285] whitespace[285,288] ident[288,293] colon[293,294] whitespace[294,295] ident[295,300] semicolon[300,301] whitespace[301,303] right-curly-bracket[303,304] whitespace[304,306] at-keyword[306,312|307,312] whitespace[312,313] ident[313,318] whitespace[318,319] left-curly-bracket[319,320] whitespace[320,323] ident[323,328] colon[328,329] whitespace[329,330] ident[330,334] semicolon[334,335] whitespace[335,337] right-curly-bracket[337,338] whitespace[338,339] right-curly-bracket[339,340] whitespace[340,341] ident[341,345] whitespace[345,346] left-curly-bracket[346,347] whitespace[347,349] ident[349,359] colon[359,360] whitespace[360,361] ident[361,364] semicolon[364,365] whitespace[365,366] right-curly-bracket[366,367] whitespace[367,368] end=368
```

## parses: tree

```
Stylesheet[0,368]
  rules[0]: AtRule[0,36] name="layer" name[1,6] block[12,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    prelude[2]: Whitespace[11,12] value=" "
    rules: QualifiedRule[15,34] block[17,34]
      prelude[0]: Ident[15,16] value="a"
      prelude[1]: Whitespace[16,17] value=" "
      declarations: Declaration[19,31] name="color" name[19,24] value[26,31]
        value: Ident[26,31] value="green"
  rules[1]: AtRule[37,126] name="media" name[38,43] block[51,126]
    prelude[0]: Whitespace[43,44] value=" "
    prelude[1]: Ident[44,50] value="screen"
    prelude[2]: Whitespace[50,51] value=" "
    rules[0]: QualifiedRule[54,71] block[56,71]
      prelude[0]: Ident[54,55] value="b"
      prelude[1]: Whitespace[55,56] value=" "
      declarations: Declaration[58,68] name="color" name[58,63] value[65,68]
        value: Ident[65,68] value="red"
    rules[1]: AtRule[73,124] name="supports" name[74,82] block[99,124]
      prelude[0]: Whitespace[82,83] value=" "
      prelude[1]: SimpleBlock[83,98] value="("
        value[0]: Ident[84,91] value="display"
        value[1]: Colon[91,92] value=":"
        value[2]: Whitespace[92,93] value=" "
        value[3]: Ident[93,97] value="grid"
      prelude[2]: Whitespace[98,99] value=" "
      rules: QualifiedRule[103,121] block[105,121]
        prelude[0]: Ident[103,104] value="i"
        prelude[1]: Whitespace[104,105] value=" "
        declarations: Declaration[107,118] name="color" name[107,112] value[114,118]
          value: Ident[114,118] value="blue"
  rules[2]: AtRule[127,181] name="container" name[128,137] block[157,181]
    prelude[0]: Whitespace[137,138] value=" "
    prelude[1]: Ident[138,139] value="x"
    prelude[2]: Whitespace[139,140] value=" "
    prelude[3]: SimpleBlock[140,156] value="("
      value[0]: Ident[141,150] value="min-width"
      value[1]: Colon[150,151] value=":"
      value[2]: Whitespace[151,152] value=" "
      value[3]: Dimension[152,155] name="px" value=1 integer name[153,155] value[152,153]
    prelude[4]: Whitespace[156,157] value=" "
    rules: QualifiedRule[160,179] block[162,179]
      prelude[0]: Ident[160,161] value="u"
      prelude[1]: Whitespace[161,162] value=" "
      declarations: Declaration[164,176] name="color" name[164,169] value[171,176]
        value: Ident[171,176] value="green"
  rules[3]: AtRule[182,218] name="scope" name[183,188] block[194,218]
    prelude[0]: Whitespace[188,189] value=" "
    prelude[1]: SimpleBlock[189,193] value="("
      value[0]: Delim[190,191] value="."
      value[1]: Ident[191,192] value="a"
    prelude[2]: Whitespace[193,194] value=" "
    rules: QualifiedRule[197,216] block[199,216]
      prelude[0]: Ident[197,198] value="s"
      prelude[1]: Whitespace[198,199] value=" "
      declarations: Declaration[201,213] name="color" name[201,206] value[208,213]
        value: Ident[208,213] value="green"
  rules[4]: AtRule[219,257] name="starting-style" name[220,234] block[235,257]
    prelude: Whitespace[234,235] value=" "
    rules: QualifiedRule[238,255] block[240,255]
      prelude[0]: Ident[238,239] value="q"
      prelude[1]: Whitespace[239,240] value=" "
      declarations: Declaration[242,252] name="opacity" name[242,249] value[251,252]
        value: Number[251,252] value=0 integer value[251,252]
  rules[5]: QualifiedRule[258,340] block[260,340]
    prelude[0]: Ident[258,259] value="p"
    prelude[1]: Whitespace[259,260] value=" "
    declarations: Declaration[263,273] name="color" name[263,268] value[270,273]
      value: Ident[270,273] value="red"
    rules[0]: QualifiedRule[276,304] block[284,304]
      prelude[0]: Delim[276,277] value="&"
      prelude[1]: Colon[277,278] value=":"
      prelude[2]: Ident[278,283] value="hover"
      prelude[3]: Whitespace[283,284] value=" "
      declarations: Declaration[288,300] name="color" name[288,293] value[295,300]
        value: Ident[295,300] value="green"
    rules[1]: AtRule[306,338] name="media" name[307,312] block[319,338]
      prelude[0]: Whitespace[312,313] value=" "
      prelude[1]: Ident[313,318] value="print"
      prelude[2]: Whitespace[318,319] value=" "
      declarations: Declaration[323,334] name="color" name[323,328] value[330,334]
        value: Ident[330,334] value="blue"
  rules[6]: QualifiedRule[341,367] block[346,367]
    prelude[0]: Ident[341,345] value="body"
    prelude[1]: Whitespace[345,346] value=" "
    declarations: Declaration[349,364] name="background" name[349,359] value[361,364]
      value: Ident[361,364] value="red"
```

## prints {"mode":"minify"}: code

```
@layer base{a{color:green}}@media screen{b{color:red}@supports(display:grid){i{color:blue}}}@container x (width>=1px){u{color:green}}@scope(.a){s{color:green}}@starting-style{q{opacity:0}}p{color:red;&:hover{color:green}@media print{color:blue}}body{background:red}
```

## prints {"mode":"beautify"}: code

```
@layer base {
  a {
    color: green;
  }
}
@media screen {
  b {
    color: red;
  }
  @supports (display: grid) {
    i {
      color: blue;
    }
  }
}
@container x (min-width: 1px) {
  u {
    color: green;
  }
}
@scope (.a) {
  s {
    color: green;
  }
}
@starting-style {
  q {
    opacity: 0;
  }
}
p {
  color: red;
  &:hover {
    color: green;
  }
  @media print {
    color: blue;
  }
}
body {
  background: red;
}

```

## prints {"mode":"copy"}: code

```
@layer base {
	a { color: green; }
}
@media screen {
	b { color: red; }
	@supports (display: grid) {
		i { color: blue; }
	}
}
@container x (min-width: 1px) {
	u { color: green; }
}
@scope (.a) {
	s { color: green; }
}
@starting-style {
	q { opacity: 0; }
}
p {
	color: red;
	&:hover {
		color: green;
	}
	@media print {
		color: blue;
	}
}
body {
	background: red;
}

```

## prints {"print":"cssMinify","minimizer":{"asset":"a.css"}}: code

```
@layer base{a{color:green}}@media screen{b{color:red}@supports(display:grid){i{color:blue}}}@container x (width>=1px){u{color:green}}@scope(.a){s{color:green}}@starting-style{q{opacity:0}}p{color:red;&:hover{color:green}@media print{color:blue}}body{background:red}
── map
{"version":3,"file":"a.css","sources":["a.css"],"sourcesContent":["@layer base {\n\ta { color: green; }\n}\n@media screen {\n\tb { color: red; }\n\t@supports (display: grid) {\n\t\ti { color: blue; }\n\t}\n}\n@container x (min-width: 1px) {\n\tu { color: green; }\n}\n@scope (.a) {\n\ts { color: green; }\n}\n@starting-style {\n\tq { opacity: 0; }\n}\np {\n\tcolor: red;\n\t&:hover {\n\t\tcolor: green;\n\t}\n\t@media print {\n\t\tcolor: blue;\n\t}\n}\nbody {\n\tbackground: red;\n}\n"],"names":[],"mappings":"AAAA,YACC,eAED,cACC,YACA,wBACC,eAGF,0BACC,eAED,WACC,eAED,gBACC,aAED,YAEC,oBAGA,yBAID"}
```
