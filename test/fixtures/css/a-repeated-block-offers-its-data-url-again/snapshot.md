## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] ident[13,23] colon[23,24] function[24,28|24,27] string[28,50|29,49] right-parenthesis[50,51] right-curly-bracket[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,60] colon[60,61] ident[61,64] right-curly-bracket[64,65] whitespace[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,74] colon[74,75] ident[75,78] semicolon[78,79] ident[79,89] colon[89,90] function[90,94|90,93] string[94,116|95,115] right-parenthesis[116,117] right-curly-bracket[117,118] whitespace[118,119] delim[119,120] ident[120,121] left-curly-bracket[121,122] ident[122,128] colon[128,129] dimension[129,132|129,130|130,132]integer whitespace[132,133] dimension[133,136|133,134|134,136]integer semicolon[136,137] ident[137,147] colon[147,148] function[148,152|148,151] string[152,174|153,173] right-parenthesis[174,175] right-curly-bracket[175,176] whitespace[176,177] delim[177,178] ident[178,179] left-curly-bracket[179,180] ident[180,191] colon[191,192] ident[192,196] semicolon[196,197] ident[197,202] colon[202,203] function[203,207|203,206] number[207,209]integer whitespace[209,210] percentage[210,213|210,212]integer whitespace[213,214] percentage[214,217|214,216]integer right-parenthesis[217,218] right-curly-bracket[218,219] delim[219,220] ident[220,221] left-curly-bracket[221,222] ident[222,227] colon[227,228] ident[228,231] right-curly-bracket[231,232] whitespace[232,233] delim[233,234] ident[234,235] left-curly-bracket[235,236] ident[236,247] colon[247,248] ident[248,252] semicolon[252,253] ident[253,258] colon[258,259] function[259,263|259,262] number[263,265]integer whitespace[265,266] percentage[266,269|266,268]integer whitespace[269,270] percentage[270,273|270,272]integer right-parenthesis[273,274] right-curly-bracket[274,275] whitespace[275,276] at-keyword[276,282|277,282] whitespace[282,283] ident[283,288] left-curly-bracket[288,289] delim[289,290] ident[290,291] left-curly-bracket[291,292] ident[292,303] colon[303,304] ident[304,308] semicolon[308,309] ident[309,314] colon[314,315] function[315,319|315,318] number[319,321]integer whitespace[321,322] percentage[322,325|322,324]integer whitespace[325,326] percentage[326,329|326,328]integer right-parenthesis[329,330] right-curly-bracket[330,331] right-curly-bracket[331,332] whitespace[332,333] delim[333,334] ident[334,335] left-curly-bracket[335,336] ident[336,342] colon[342,343] dimension[343,346|343,344|344,346]integer whitespace[346,347] dimension[347,350|347,348|348,350]integer semicolon[350,351] ident[351,362] colon[362,363] ident[363,367] semicolon[367,368] ident[368,375] colon[375,376] ident[376,380] right-curly-bracket[380,381] whitespace[381,382] end=382
```

## parses: tree

```
Stylesheet[0,382]
  rules[0]: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="RED"
    declarations[1]: Declaration[13,51] name="background" name[13,23] value[24,51]
      value: Function[24,51] name="url" name[24,27]
        value: String[28,50] value="data:text/css,a{b:c}" value[29,49]
  rules[1]: QualifiedRule[52,65] block[54,65]
    prelude[0]: Delim[52,53] value="."
    prelude[1]: Ident[53,54] value="b"
    declarations: Declaration[55,64] name="color" name[55,60] value[61,64]
      value: Ident[61,64] value="RED"
  rules[2]: QualifiedRule[66,118] block[68,118]
    prelude[0]: Delim[66,67] value="."
    prelude[1]: Ident[67,68] value="c"
    declarations[0]: Declaration[69,78] name="color" name[69,74] value[75,78]
      value: Ident[75,78] value="RED"
    declarations[1]: Declaration[79,117] name="background" name[79,89] value[90,117]
      value: Function[90,117] name="url" name[90,93]
        value: String[94,116] value="data:text/css,a{b:c}" value[95,115]
  rules[3]: QualifiedRule[119,176] block[121,176]
    prelude[0]: Delim[119,120] value="."
    prelude[1]: Ident[120,121] value="d"
    declarations[0]: Declaration[122,136] name="margin" name[122,128] value[129,136]
      value[0]: Dimension[129,132] name="px" value=0 integer name[130,132] value[129,130]
      value[1]: Whitespace[132,133] value=" "
      value[2]: Dimension[133,136] name="px" value=0 integer name[134,136] value[133,134]
    declarations[1]: Declaration[137,175] name="background" name[137,147] value[148,175]
      value: Function[148,175] name="url" name[148,151]
        value: String[152,174] value="data:text/css,a{b:c}" value[153,173]
  rules[4]: QualifiedRule[177,219] block[179,219]
    prelude[0]: Delim[177,178] value="."
    prelude[1]: Ident[178,179] value="e"
    declarations[0]: Declaration[180,196] name="user-select" name[180,191] value[192,196]
      value: Ident[192,196] value="none"
    declarations[1]: Declaration[197,218] name="color" name[197,202] value[203,218]
      value: Function[203,218] name="hwb" name[203,206]
        value[0]: Number[207,209] value=90 integer value[207,209]
        value[1]: Whitespace[209,210] value=" "
        value[2]: Percentage[210,213] value=10 integer value[210,212]
        value[3]: Whitespace[213,214] value=" "
        value[4]: Percentage[214,217] value=10 integer value[214,216]
  rules[5]: QualifiedRule[219,232] block[221,232]
    prelude[0]: Delim[219,220] value="."
    prelude[1]: Ident[220,221] value="f"
    declarations: Declaration[222,231] name="color" name[222,227] value[228,231]
      value: Ident[228,231] value="RED"
  rules[6]: QualifiedRule[233,275] block[235,275]
    prelude[0]: Delim[233,234] value="."
    prelude[1]: Ident[234,235] value="g"
    declarations[0]: Declaration[236,252] name="user-select" name[236,247] value[248,252]
      value: Ident[248,252] value="none"
    declarations[1]: Declaration[253,274] name="color" name[253,258] value[259,274]
      value: Function[259,274] name="hwb" name[259,262]
        value[0]: Number[263,265] value=90 integer value[263,265]
        value[1]: Whitespace[265,266] value=" "
        value[2]: Percentage[266,269] value=10 integer value[266,268]
        value[3]: Whitespace[269,270] value=" "
        value[4]: Percentage[270,273] value=10 integer value[270,272]
  rules[7]: AtRule[276,332] name="media" name[277,282] block[288,332]
    prelude[0]: Whitespace[282,283] value=" "
    prelude[1]: Ident[283,288] value="print"
    rules: QualifiedRule[289,331] block[291,331]
      prelude[0]: Delim[289,290] value="."
      prelude[1]: Ident[290,291] value="h"
      declarations[0]: Declaration[292,308] name="user-select" name[292,303] value[304,308]
        value: Ident[304,308] value="none"
      declarations[1]: Declaration[309,330] name="color" name[309,314] value[315,330]
        value: Function[315,330] name="hwb" name[315,318]
          value[0]: Number[319,321] value=90 integer value[319,321]
          value[1]: Whitespace[321,322] value=" "
          value[2]: Percentage[322,325] value=10 integer value[322,324]
          value[3]: Whitespace[325,326] value=" "
          value[4]: Percentage[326,329] value=10 integer value[326,328]
  rules[8]: QualifiedRule[333,381] block[335,381]
    prelude[0]: Delim[333,334] value="."
    prelude[1]: Ident[334,335] value="i"
    declarations[0]: Declaration[336,350] name="margin" name[336,342] value[343,350]
      value[0]: Dimension[343,346] name="px" value=0 integer name[344,346] value[343,344]
      value[1]: Whitespace[346,347] value=" "
      value[2]: Dimension[347,350] name="px" value=0 integer name[348,350] value[347,348]
    declarations[1]: Declaration[351,367] name="user-select" name[351,362] value[363,367]
      value: Ident[363,367] value="none"
    declarations[2]: Declaration[368,380] name="display" name[368,375] value[376,380]
      value: Ident[376,380] value="flex"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  background: url("data:text/css,a{b:c}");
}
.b {
  color: red;
}
.c {
  color: red;
  background: url("data:text/css,a{b:c}");
}
.d {
  margin: 0px 0px;
  background: url("data:text/css,a{b:c}");
}
.e {
  user-select: none;
  color: hwb(90 10% 10%);
}
.f {
  color: red;
}
.g {
  user-select: none;
  color: hwb(90 10% 10%);
}
@media print {
  .h {
    user-select: none;
    color: hwb(90 10% 10%);
  }
}
.i {
  margin: 0px 0px;
  user-select: none;
  display: flex;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;background:url(data:text/css,a{b:c})}.b{color:red}.c{color:red;background:url(data:text/css,a{b:c})}.d{background:url(data:text/css,a{b:c});margin:0}.e{user-select:none;color:hwb(90 10% 10%)}.f{color:red}.g{user-select:none;color:hwb(90 10% 10%)}@media print{.h{user-select:none;color:hwb(90 10% 10%)}}.i{user-select:none;margin:0;display:flex}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","environment":{"browsers":["chrome 60","firefox 60","safari 11"]}}: code

```
.a{color:red;background:url(data:text/css,a{b:c})}.b{color:red}.c{color:red;background:url(data:text/css,a{b:c})}.d{background:url(data:text/css,a{b:c});margin:0}.e{-webkit-user-select:none;-moz-user-select:none;user-select:none;color:#80e61a;color:hwb(90 10% 10%)}.f{color:red}.g{-webkit-user-select:none;-moz-user-select:none;user-select:none;color:#80e61a;color:hwb(90 10% 10%)}@media print{.h{-webkit-user-select:none;-moz-user-select:none;user-select:none;color:#80e61a;color:hwb(90 10% 10%)}}.i{-webkit-user-select:none;-moz-user-select:none;user-select:none;margin:0;display:flex}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","environment":{"browsers":["chrome 60","firefox 60","safari 11"]}}: offers

```
css:"a{b:c}" css:"a{b:c}" css:"a{b:c}"
```

## prints {"mode":"copy"}: code

```
.a{color:RED;background:url("data:text/css,a{b:c}")}.b{color:RED}
.c{color:RED;background:url("data:text/css,a{b:c}")}
.d{margin:0px 0px;background:url("data:text/css,a{b:c}")}
.e{user-select:none;color:hwb(90 10% 10%)}.f{color:RED}
.g{user-select:none;color:hwb(90 10% 10%)}
@media print{.h{user-select:none;color:hwb(90 10% 10%)}}
.i{margin:0px 0px;user-select:none;display:flex}

```
