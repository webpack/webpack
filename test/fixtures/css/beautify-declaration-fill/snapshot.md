## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,13] ident[13,23] colon[23,24] whitespace[24,25] ident[25,36] whitespace[36,37] url[37,71|41,70] whitespace[71,72] dimension[72,78|72,76|76,78]integer whitespace[78,79] ident[79,85] whitespace[85,86] ident[86,95] semicolon[95,96] whitespace[96,99] ident[99,109] colon[109,110] whitespace[110,111] ident[111,122] whitespace[122,123] url[123,157|127,156] whitespace[157,158] dimension[158,164|158,162|162,164]integer whitespace[164,165] ident[165,171] whitespace[171,172] ident[172,181] whitespace[181,182] delim[182,183] ident[183,192] semicolon[192,193] whitespace[193,196] ident[196,203] colon[203,204] whitespace[204,205] string[205,230|206,229] whitespace[230,231] string[231,252|232,251] whitespace[252,253] string[253,271|254,270] semicolon[271,272] whitespace[272,275] ident[275,281] colon[281,282] whitespace[282,283] function[283,288|283,287] dimension[288,293|288,291|291,293]integer whitespace[293,294] delim[294,295] whitespace[295,296] dimension[296,300|296,298|298,300]integer right-parenthesis[300,301] whitespace[301,302] ident[302,307] whitespace[307,308] ident[308,311] semicolon[311,312] whitespace[312,315] ident[315,326] colon[326,327] whitespace[327,328] ident[328,333] whitespace[333,334] ident[334,339] whitespace[339,340] ident[340,345] whitespace[345,346] ident[346,351] whitespace[351,352] ident[352,357] whitespace[357,358] ident[358,363] semicolon[363,364] whitespace[364,367] ident[367,378] colon[378,379] whitespace[379,380] ident[380,386] whitespace[386,387] ident[387,393] whitespace[393,394] ident[394,400] whitespace[400,401] ident[401,407] whitespace[407,408] ident[408,414] whitespace[414,415] ident[415,421] whitespace[421,422] ident[422,426] delim[426,427] ident[427,436] semicolon[436,437] whitespace[437,440] ident[440,448] colon[448,449] whitespace[449,450] ident[450,461] whitespace[461,462] url[462,496|466,495] whitespace[496,497] dimension[497,503|497,501|501,503]integer whitespace[503,504] ident[504,510] whitespace[510,511] ident[511,520] semicolon[520,521] whitespace[521,522] right-curly-bracket[522,523] whitespace[523,524] at-keyword[524,530|525,530] whitespace[530,531] ident[531,536] whitespace[536,537] left-curly-bracket[537,538] whitespace[538,541] delim[541,542] ident[542,548] whitespace[548,549] left-curly-bracket[549,550] whitespace[550,555] ident[555,565] colon[565,566] whitespace[566,567] ident[567,578] whitespace[578,579] url[579,613|583,612] whitespace[613,614] dimension[614,620|614,618|618,620]integer whitespace[620,621] ident[621,627] whitespace[627,628] ident[628,637] semicolon[637,638] whitespace[638,641] right-curly-bracket[641,642] whitespace[642,643] right-curly-bracket[643,644] whitespace[644,645] end=645
```

## parses: tree

```
Stylesheet[0,645]
  rules[0]: QualifiedRule[0,523] block[9,523]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="example"
    prelude[2]: Whitespace[8,9] value=" "
    declarations[0]: Declaration[13,95] name="background" name[13,23] value[25,95]
      value[0]: Ident[25,36] value="transparent"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Url[37,71] value="/long/path/to/dummy-image.svg" value[41,70]
      value[3]: Whitespace[71,72] value=" "
      value[4]: Dimension[72,78] name="px" value=1000 integer name[76,78] value[72,76]
      value[5]: Whitespace[78,79] value=" "
      value[6]: Ident[79,85] value="center"
      value[7]: Whitespace[85,86] value=" "
      value[8]: Ident[86,95] value="no-repeat"
    declarations[1]: Declaration[99,192] name="background" important name[99,109] value[111,181]
      value[0]: Ident[111,122] value="transparent"
      value[1]: Whitespace[122,123] value=" "
      value[2]: Url[123,157] value="/long/path/to/dummy-image.svg" value[127,156]
      value[3]: Whitespace[157,158] value=" "
      value[4]: Dimension[158,164] name="px" value=1000 integer name[162,164] value[158,162]
      value[5]: Whitespace[164,165] value=" "
      value[6]: Ident[165,171] value="center"
      value[7]: Whitespace[171,172] value=" "
      value[8]: Ident[172,181] value="no-repeat"
    declarations[2]: Declaration[196,271] name="content" name[196,203] value[205,271]
      value[0]: String[205,230] value="quoted text with spaces" value[206,229]
      value[1]: Whitespace[230,231] value=" "
      value[2]: String[231,252] value="another quoted text" value[232,251]
      value[3]: Whitespace[252,253] value=" "
      value[4]: String[253,271] value="last quoted text" value[254,270]
    declarations[3]: Declaration[275,311] name="border" name[275,281] value[283,311]
      value[0]: Function[283,301] name="calc" name[283,287]
        value[0]: Dimension[288,293] name="px" value=100 integer name[291,293] value[288,291]
        value[1]: Whitespace[293,294] value=" "
        value[2]: Delim[294,295] value="+"
        value[3]: Whitespace[295,296] value=" "
        value[4]: Dimension[296,300] name="px" value=20 integer name[298,300] value[296,298]
      value[1]: Whitespace[301,302] value=" "
      value[2]: Ident[302,307] value="solid"
      value[3]: Whitespace[307,308] value=" "
      value[4]: Ident[308,311] value="red"
    declarations[4]: Declaration[315,363] name="font-family" name[315,326] value[328,363]
      value[0]: Ident[328,333] value="ab"
      value[1]: Whitespace[333,334] value=" "
      value[2]: Ident[334,339] value="cd"
      value[3]: Whitespace[339,340] value=" "
      value[4]: Ident[340,345] value="ef"
      value[5]: Whitespace[345,346] value=" "
      value[6]: Ident[346,351] value="gh"
      value[7]: Whitespace[351,352] value=" "
      value[8]: Ident[352,357] value="ij"
      value[9]: Whitespace[357,358] value=" "
      value[10]: Ident[358,363] value="kl"
    declarations[5]: Declaration[367,436] name="font-family" important name[367,378] value[380,426]
      value[0]: Ident[380,386] value="Family"
      value[1]: Whitespace[386,387] value=" "
      value[2]: Ident[387,393] value="Family"
      value[3]: Whitespace[393,394] value=" "
      value[4]: Ident[394,400] value="Family"
      value[5]: Whitespace[400,401] value=" "
      value[6]: Ident[401,407] value="Family"
      value[7]: Whitespace[407,408] value=" "
      value[8]: Ident[408,414] value="Family"
      value[9]: Whitespace[414,415] value=" "
      value[10]: Ident[415,421] value="Family"
      value[11]: Whitespace[421,422] value=" "
      value[12]: Ident[422,426] value="a"
    declarations[6]: Declaration[440,520] name="--opaque" name[440,448] value[450,520]
      value[0]: Ident[450,461] value="transparent"
      value[1]: Whitespace[461,462] value=" "
      value[2]: Url[462,496] value="/long/path/to/dummy-image.svg" value[466,495]
      value[3]: Whitespace[496,497] value=" "
      value[4]: Dimension[497,503] name="px" value=1000 integer name[501,503] value[497,501]
      value[5]: Whitespace[503,504] value=" "
      value[6]: Ident[504,510] value="center"
      value[7]: Whitespace[510,511] value=" "
      value[8]: Ident[511,520] value="no-repeat"
  rules[1]: AtRule[524,644] name="media" name[525,530] block[537,644]
    prelude[0]: Whitespace[530,531] value=" "
    prelude[1]: Ident[531,536] value="print"
    prelude[2]: Whitespace[536,537] value=" "
    rules: QualifiedRule[541,642] block[549,642]
      prelude[0]: Delim[541,542] value="."
      prelude[1]: Ident[542,548] value="nested"
      prelude[2]: Whitespace[548,549] value=" "
      declarations: Declaration[555,637] name="background" name[555,565] value[567,637]
        value[0]: Ident[567,578] value="transparent"
        value[1]: Whitespace[578,579] value=" "
        value[2]: Url[579,613] value="/long/path/to/dummy-image.svg" value[583,612]
        value[3]: Whitespace[613,614] value=" "
        value[4]: Dimension[614,620] name="px" value=1000 integer name[618,620] value[614,618]
        value[5]: Whitespace[620,621] value=" "
        value[6]: Ident[621,627] value="center"
        value[7]: Whitespace[627,628] value=" "
        value[8]: Ident[628,637] value="no-repeat"
```

## prints {"mode":"beautify"}: code

```
.example {
  background: transparent url(/long/path/to/dummy-image.svg) 1000px center
    no-repeat;
  background: transparent url(/long/path/to/dummy-image.svg) 1000px center
    no-repeat !important;
  content: "quoted text with spaces" "another quoted text" "last quoted text";
  border: calc(100px + 20px) solid red;
  font-family: \61 b \63 d \65 f \67 h \69 j \6b l;
  font-family: Family Family Family Family Family Family \61  !important;
  --opaque: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
}
@media print {
  .nested {
    background: transparent url(/long/path/to/dummy-image.svg) 1000px center
      no-repeat;
  }
}

```

## prints {"mode":"minify"}: code

```
.example{content:"quoted text with spaces""another quoted text""last quoted text";--opaque:transparent url(/long/path/to/dummy-image.svg)1000px center no-repeat;background:#0000 url(/long/path/to/dummy-image.svg)1000px center no-repeat;background:#0000 url(/long/path/to/dummy-image.svg)1000px center no-repeat!important;border:120px solid red;font-family:ab cd ef gh ij kl;font-family:Family Family Family Family Family Family a!important}@media print{.nested{background:#0000 url(/long/path/to/dummy-image.svg)1000px center no-repeat}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
.example {
  background: transparent
    url(/long/path/to/dummy-image.svg)
    1000px center no-repeat;
  background: transparent
    url(/long/path/to/dummy-image.svg)
    1000px center no-repeat !important;
  content: "quoted text with spaces"
    "another quoted text"
    "last quoted text";
  border: calc(100px + 20px) solid red;
  font-family: \61 b \63 d \65 f \67 h
    \69 j \6b l;
  font-family: Family Family Family
    Family Family Family \61  !important;
  --opaque: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
}
@media print {
  .nested {
    background: transparent
      url(/long/path/to/dummy-image.svg)
      1000px center no-repeat;
  }
}

```

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
.example {
    background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
    background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat !important;
    content: "quoted text with spaces" "another quoted text" "last quoted text";
    border: calc(100px + 20px) solid red;
    font-family: \61 b \63 d \65 f \67 h \69 j \6b l;
    font-family: Family Family Family Family Family Family \61  !important;
    --opaque: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
}
@media print {
    .nested {
        background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
    }
}

```

## prints {"mode":"copy"}: code

```
.example {
  background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
  background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat !important;
  content: "quoted text with spaces" "another quoted text" "last quoted text";
  border: calc(100px + 20px) solid red;
  font-family: \61 b \63 d \65 f \67 h \69 j \6b l;
  font-family: Family Family Family Family Family Family \61 !important;
  --opaque: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
}
@media print {
  .nested {
    background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
  }
}

```
