## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,18] colon[18,19] whitespace[19,20] function[20,24|20,23] string[24,32|25,31] right-parenthesis[32,33] semicolon[33,34] whitespace[34,39] ident[39,49] colon[49,50] whitespace[50,51] url[51,59|55,58] semicolon[59,60] whitespace[60,65] ident[65,75] colon[75,76] whitespace[76,77] url[77,85|81,84] semicolon[85,86] whitespace[86,91] ident[91,101] colon[101,102] whitespace[102,103] ident[103,106] semicolon[106,107] whitespace[107,108] right-curly-bracket[108,109] whitespace[109,111] colon[111,112] function[112,116|112,115] left-square-bracket[116,117] ident[117,120] delim[120,121] string[121,124|122,123] right-square-bracket[124,125] right-parenthesis[125,126] whitespace[126,127] left-curly-bracket[127,128] whitespace[128,129] right-curly-bracket[129,130] whitespace[130,131] colon[131,132] function[132,136|132,135] ident[136,139] comment[139,144|141,142|139,141]/* right-parenthesis[144,145] whitespace[145,146] left-curly-bracket[146,147] whitespace[147,148] right-curly-bracket[148,149] whitespace[149,150] colon[150,151] function[151,155|151,154] colon[155,156] function[156,166|156,165] dimension[166,168|166,167|167,168]integer whitespace[168,169] ident[169,171] whitespace[171,172] left-square-bracket[172,173] ident[173,176] delim[176,177] string[177,180|178,179] right-square-bracket[180,181] right-parenthesis[181,182] right-parenthesis[182,183] whitespace[183,184] left-curly-bracket[184,185] whitespace[185,186] right-curly-bracket[186,187] whitespace[187,188] left-square-bracket[188,189] ident[189,192] delim[192,193] ident[193,195] right-square-bracket[195,196] whitespace[196,197] left-curly-bracket[197,198] whitespace[198,199] right-curly-bracket[199,200] whitespace[200,201] left-square-bracket[201,202] ident[202,205] delim[205,206] ident[206,208] right-square-bracket[208,209] whitespace[209,210] left-curly-bracket[210,211] whitespace[211,212] right-curly-bracket[212,213] whitespace[213,214] left-square-bracket[214,215] ident[215,218] delim[218,219] ident[219,221] right-square-bracket[221,222] whitespace[222,223] left-curly-bracket[223,224] whitespace[224,225] right-curly-bracket[225,226] whitespace[226,227] left-square-bracket[227,228] ident[228,231] delim[231,232] ident[232,252] right-square-bracket[252,253] whitespace[253,254] left-curly-bracket[254,255] whitespace[255,256] right-curly-bracket[256,257] whitespace[257,259] ident[259,265] whitespace[265,266] left-curly-bracket[266,267] whitespace[267,268] right-curly-bracket[268,269] whitespace[269,271] ident[271,275] left-curly-bracket[275,276] whitespace[276,281] ident[281,286] colon[286,287] whitespace[287,288] ident[288,290] semicolon[290,291] whitespace[291,292] right-curly-bracket[292,293] whitespace[293,295] left-square-bracket[295,296] ident[296,300] delim[300,301] semicolon[301,302] right-square-bracket[302,303] whitespace[303,304] left-curly-bracket[304,305] whitespace[305,306] right-curly-bracket[306,307] whitespace[307,309] delim[309,310] ident[310,314] whitespace[314,315] left-curly-bracket[315,316] whitespace[316,321] ident[321,329] colon[329,330] whitespace[330,331] ident[331,334] whitespace[334,335] right-curly-bracket[335,336] whitespace[336,337] end=337
```

## parses: tree

```
Stylesheet[0,337]
  rules[0]: QualifiedRule[0,109] block[2,109]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,33] name="background" name[8,18] value[20,33]
      value: Function[20,33] name="url" name[20,23]
        value: String[24,32] value="a).png" value[25,31]
    declarations[1]: Declaration[39,59] name="background" name[39,49] value[51,59]
      value: Url[51,59] value="a;a" value[55,58]
    declarations[2]: Declaration[65,85] name="background" name[65,75] value[77,85]
      value: Url[77,85] value="a/*" value[81,84]
    declarations[3]: Declaration[91,106] name="background" name[91,101] value[103,106]
      value: Ident[103,106] value=";a"
  rules[1]: QualifiedRule[111,130] block[127,130]
    prelude[0]: Colon[111,112] value=":"
    prelude[1]: Function[112,126] name="not" name[112,115]
      value: SimpleBlock[116,125] value="["
        value[0]: Ident[117,120] value="foo"
        value[1]: Delim[120,121] value="="
        value[2]: String[121,124] value=")" value[122,123]
    prelude[2]: Whitespace[126,127] value=" "
  rules[2]: QualifiedRule[131,149] block[146,149]
    prelude[0]: Colon[131,132] value=":"
    prelude[1]: Function[132,145] name="not" name[132,135]
      value: Ident[136,139] value="div"
    prelude[2]: Whitespace[145,146] value=" "
  rules[3]: QualifiedRule[150,187] block[184,187]
    prelude[0]: Colon[150,151] value=":"
    prelude[1]: Function[151,183] name="not" name[151,154]
      value[0]: Colon[155,156] value=":"
      value[1]: Function[156,182] name="nth-child" name[156,165]
        value[0]: Dimension[166,168] name="n" value=2 integer name[167,168] value[166,167]
        value[1]: Whitespace[168,169] value=" "
        value[2]: Ident[169,171] value="of"
        value[3]: Whitespace[171,172] value=" "
        value[4]: SimpleBlock[172,181] value="["
          value[0]: Ident[173,176] value="foo"
          value[1]: Delim[176,177] value="="
          value[2]: String[177,180] value=")" value[178,179]
    prelude[2]: Whitespace[183,184] value=" "
  rules[4]: QualifiedRule[188,200] block[197,200]
    prelude[0]: SimpleBlock[188,196] value="["
      value[0]: Ident[189,192] value="foo"
      value[1]: Delim[192,193] value="="
      value[2]: Ident[193,195] value="\""
    prelude[1]: Whitespace[196,197] value=" "
  rules[5]: QualifiedRule[201,213] block[210,213]
    prelude[0]: SimpleBlock[201,209] value="["
      value[0]: Ident[202,205] value="foo"
      value[1]: Delim[205,206] value="="
      value[2]: Ident[206,208] value="{"
    prelude[1]: Whitespace[209,210] value=" "
  rules[6]: QualifiedRule[214,226] block[223,226]
    prelude[0]: SimpleBlock[214,222] value="["
      value[0]: Ident[215,218] value="foo"
      value[1]: Delim[218,219] value="="
      value[2]: Ident[219,221] value="("
    prelude[1]: Whitespace[222,223] value=" "
  rules[7]: QualifiedRule[227,257] block[254,257]
    prelude[0]: SimpleBlock[227,253] value="["
      value[0]: Ident[228,231] value="foo"
      value[1]: Delim[231,232] value="="
      value[2]: Ident[232,252] value="yes:(it's work)"
    prelude[1]: Whitespace[253,254] value=" "
  rules[8]: QualifiedRule[259,269] block[266,269]
    prelude[0]: Ident[259,265] value="@noat"
    prelude[1]: Whitespace[265,266] value=" "
  rules[9]: QualifiedRule[271,293] block[275,293]
    prelude: Ident[271,275] value="h1\\"
    declarations: Declaration[281,290] name="color" name[281,286] value[288,290]
      value: Ident[288,290] value="\\"
  rules[10]: QualifiedRule[295,307] block[304,307]
    prelude[0]: SimpleBlock[295,303] value="["
      value[0]: Ident[296,300] value="attr"
      value[1]: Delim[300,301] value="="
      value[2]: Semicolon[301,302] value=";"
    prelude[1]: Whitespace[303,304] value=" "
  rules[11]: QualifiedRule[309,336] block[315,336]
    prelude[0]: Delim[309,310] value="."
    prelude[1]: Ident[310,314] value="prop"
    prelude[2]: Whitespace[314,315] value=" "
    declarations: Declaration[321,335] name="bolor" name[321,329] value[331,334]
      value: Ident[331,334] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("a).png");
  background: url(a;a);
  background: url(a/*);
  background: \;a;
}

:not([foo=")"]) {
}
:not(div/*)*/) {
}
:not(:nth-child(2n of [foo=")"])) {
}
[foo=\"] {
}
[foo=\{] {
}
[foo=\(] {
}
[foo=yes\:\(it\'s\ work\)] {
}

\@noat {
}

h1\\ {
  color: \\;
}

[attr=;] {
}

.prop {
  \62 olor: red;
}

```

## prints {"mode":"minify"}: code

```
a{background:url(a\).png);background:url(a;a);background:url(a/*);background:\;a}h1\\{color:\\}.prop{bolor:red}
```

## prints {"mode":"copy"}: code

```
a {
    background: url("a).png");
    background: url(a;a);
    background: url(a/*);
    background: \;a;
}

:not([foo=")"]) { }
:not(div/*)*/) { }
:not(:nth-child(2n of [foo=")"])) { }
[foo=\"] { }
[foo=\{] { }
[foo=\(] { }
[foo=yes\:\(it\'s\ work\)] { }

\@noat { }

h1\\{
    color: \\;
}

[attr=;] { }

.prop {
    \62 olor: red
}

```
