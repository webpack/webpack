## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] comment[7,16|9,14|7,9]/* whitespace[16,17] comment[17,26|19,24|17,19]/* whitespace[26,27] comment[27,38|29,36|27,29]/* whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,42] delim[42,43] ident[43,50] whitespace[50,51] comment[51,63|53,61|51,53]/* whitespace[63,65] delim[65,66] whitespace[66,67] comment[67,78|69,76|67,69]/* whitespace[78,79] delim[79,80] ident[80,85] whitespace[85,86] left-curly-bracket[86,87] right-curly-bracket[87,88] whitespace[88,89] delim[89,90] ident[90,97] whitespace[97,98] comment[98,110|100,108|98,100]/* whitespace[110,111] delim[111,112] whitespace[112,113] comment[113,124|115,122|113,115]/* whitespace[124,125] delim[125,126] ident[126,131] whitespace[131,132] left-curly-bracket[132,133] right-curly-bracket[133,134] whitespace[134,135] delim[135,136] ident[136,143] whitespace[143,144] comment[144,156|146,154|144,146]/* whitespace[156,157] delim[157,158] whitespace[158,159] comment[159,170|161,168|159,161]/* whitespace[170,171] delim[171,172] ident[172,177] whitespace[177,178] left-curly-bracket[178,179] right-curly-bracket[179,180] whitespace[180,181] delim[181,182] ident[182,187] comma[187,188] whitespace[188,189] comment[189,199|191,197|189,191]/* whitespace[199,200] delim[200,201] ident[201,207] colon[207,208] ident[208,213] whitespace[213,214] left-curly-bracket[214,215] right-curly-bracket[215,216] whitespace[216,217] delim[217,218] ident[218,219] comment[219,233|221,231|219,221]/* delim[233,234] ident[234,235] comma[235,236] whitespace[236,237] delim[237,238] ident[238,239] colon[239,240] comment[240,257|242,255|240,242]/* ident[257,262] comma[262,263] whitespace[263,264] delim[264,265] ident[265,266] left-square-bracket[266,267] ident[267,272] delim[272,273] string[273,280|274,279] right-square-bracket[280,281] whitespace[281,282] left-curly-bracket[282,283] right-curly-bracket[283,284] whitespace[284,285] at-keyword[285,301|286,301] whitespace[301,302] colon[302,303] ident[303,312] whitespace[312,313] delim[313,314] ident[314,319] whitespace[319,320] comment[320,329|322,327|320,322]/* whitespace[329,330] comment[330,339|332,337|330,332]/* whitespace[339,340] delim[340,341] ident[341,347] semicolon[347,348] whitespace[348,349] delim[349,350] ident[350,351] left-square-bracket[351,352] ident[352,355] comment[355,363|357,361|355,357]/* delim[363,364] ident[364,367] delim[367,368] comment[368,379|370,377|368,370]/* ident[379,382] right-square-bracket[382,383] whitespace[383,384] left-curly-bracket[384,385] right-curly-bracket[385,386] whitespace[386,387] end=387
```

## parses: tree

```
Stylesheet[0,387]
  rules[0]: QualifiedRule[0,41] block[39,41]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="field"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Whitespace[16,17] value="\n"
    prelude[4]: Whitespace[26,27] value="\n"
    prelude[5]: Whitespace[38,39] value=" "
  rules[1]: QualifiedRule[42,88] block[86,88]
    prelude[0]: Delim[42,43] value="."
    prelude[1]: Ident[43,50] value="element"
    prelude[2]: Whitespace[50,51] value=" "
    prelude[3]: Whitespace[63,65] value="  "
    prelude[4]: Delim[65,66] value=">"
    prelude[5]: Whitespace[66,67] value=" "
    prelude[6]: Whitespace[78,79] value=" "
    prelude[7]: Delim[79,80] value="."
    prelude[8]: Ident[80,85] value="child"
    prelude[9]: Whitespace[85,86] value=" "
  rules[2]: QualifiedRule[89,134] block[132,134]
    prelude[0]: Delim[89,90] value="."
    prelude[1]: Ident[90,97] value="element"
    prelude[2]: Whitespace[97,98] value="\n"
    prelude[3]: Whitespace[110,111] value="\n"
    prelude[4]: Delim[111,112] value="+"
    prelude[5]: Whitespace[112,113] value="\n"
    prelude[6]: Whitespace[124,125] value="\n"
    prelude[7]: Delim[125,126] value="."
    prelude[8]: Ident[126,131] value="child"
    prelude[9]: Whitespace[131,132] value=" "
  rules[3]: QualifiedRule[135,180] block[178,180]
    prelude[0]: Delim[135,136] value="."
    prelude[1]: Ident[136,143] value="element"
    prelude[2]: Whitespace[143,144] value="\n"
    prelude[3]: Whitespace[156,157] value="\n"
    prelude[4]: Delim[157,158] value="~"
    prelude[5]: Whitespace[158,159] value="\n"
    prelude[6]: Whitespace[170,171] value="\n"
    prelude[7]: Delim[171,172] value="."
    prelude[8]: Ident[172,177] value="child"
    prelude[9]: Whitespace[177,178] value=" "
  rules[4]: QualifiedRule[181,216] block[214,216]
    prelude[0]: Delim[181,182] value="."
    prelude[1]: Ident[182,187] value="first"
    prelude[2]: Comma[187,188] value=","
    prelude[3]: Whitespace[188,189] value="\n"
    prelude[4]: Whitespace[199,200] value="\n"
    prelude[5]: Delim[200,201] value="."
    prelude[6]: Ident[201,207] value="second"
    prelude[7]: Colon[207,208] value=":"
    prelude[8]: Ident[208,213] value="HOVER"
    prelude[9]: Whitespace[213,214] value=" "
  rules[5]: QualifiedRule[217,284] block[282,284]
    prelude[0]: Delim[217,218] value="."
    prelude[1]: Ident[218,219] value="a"
    prelude[2]: Delim[233,234] value="."
    prelude[3]: Ident[234,235] value="b"
    prelude[4]: Comma[235,236] value=","
    prelude[5]: Whitespace[236,237] value=" "
    prelude[6]: Delim[237,238] value="."
    prelude[7]: Ident[238,239] value="a"
    prelude[8]: Colon[239,240] value=":"
    prelude[9]: Ident[257,262] value="HOVER"
    prelude[10]: Comma[262,263] value=","
    prelude[11]: Whitespace[263,264] value=" "
    prelude[12]: Delim[264,265] value="."
    prelude[13]: Ident[265,266] value="a"
    prelude[14]: SimpleBlock[266,281] value="["
      value[0]: Ident[267,272] value="title"
      value[1]: Delim[272,273] value="="
      value[2]: String[273,280] value="a > b" value[274,279]
    prelude[15]: Whitespace[281,282] value=" "
  rules[6]: AtRule[285,347] name="custom-selector" name[286,301]
    prelude[0]: Whitespace[301,302] value=" "
    prelude[1]: Colon[302,303] value=":"
    prelude[2]: Ident[303,312] value="--comment"
    prelude[3]: Whitespace[312,313] value=" "
    prelude[4]: Delim[313,314] value="."
    prelude[5]: Ident[314,319] value="first"
    prelude[6]: Whitespace[319,320] value=" "
    prelude[7]: Whitespace[329,330] value="\n"
    prelude[8]: Whitespace[339,340] value="\n"
    prelude[9]: Delim[340,341] value="."
    prelude[10]: Ident[341,347] value="second"
  rules[7]: QualifiedRule[349,386] block[384,386]
    prelude[0]: Delim[349,350] value="."
    prelude[1]: Ident[350,351] value="a"
    prelude[2]: SimpleBlock[351,383] value="["
      value[0]: Ident[352,355] value="foo"
      value[1]: Delim[363,364] value="|"
      value[2]: Ident[364,367] value="att"
      value[3]: Delim[367,368] value="="
      value[4]: Ident[379,382] value="val"
    prelude[3]: Whitespace[383,384] value=" "
```

## prints {"mode":"beautify"}: code

```
.field /* one */
/* two */
/* three */ {
}
.element /* before */ > /* after */ .child {
}
.element
/* before */
+
/* after */
.child {
}
.element
/* before */
~
/* after */
.child {
}
.first,
/* KEEP */
.second:hover {
}
.a/* compound */.b, .a:/* KEEP PSEUDO */hover, .a[title="a > b"] {
}
@custom-selector :--comment .first /* one */
/* two */
.second;
.a[foo/* NS */|att=/* VALUE */val] {
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--comment .first .second;
```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
.field {
}
.element > .child {
}
.element + .child {
}
.element ~ .child {
}
.first,
.second:hover {
}
.a.b,
.a:hover,
.a[title="a > b"] {
}
@custom-selector :--comment .first .second;
.a[foo|att="val"] {
}

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
.field /* one */
/* two */
/* three */ {
}
.element /* before */ > /* after */ .child {
}
.element
/* before */
+
/* after */
.child {
}
.element
/* before */
~
/* after */
.child {
}
.first,
/* KEEP */
.second:HOVER {
}
.a/* compound */.b, .a:/* KEEP PSEUDO */HOVER, .a[title="a > b"] {
}
@custom-selector :--comment .first /* one */
/* two */
.second;
.a[foo/* NS */|att=/* VALUE */val] {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@custom-selector :--comment .first .second;
```

## prints {"mode":"copy"}: code

```
.field /* one */
/* two */
/* three */ {}
.element /* before */  > /* after */ .child {}
.element
/* before */
+
/* after */
.child {}
.element
/* before */
~
/* after */
.child {}
.first,
/* KEEP */
.second:HOVER {}
.a/* compound */.b, .a:/* KEEP PSEUDO */HOVER, .a[title="a > b"] {}
@custom-selector :--comment .first /* one */
/* two */
.second;
.a[foo/* NS */|att=/* VALUE */val] {}

```
