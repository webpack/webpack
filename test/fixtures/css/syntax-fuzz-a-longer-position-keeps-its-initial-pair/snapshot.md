## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] percentage[18,20|18,19]integer whitespace[20,21] ident[21,24] right-curly-bracket[24,25] whitespace[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,38] colon[38,39] ident[39,43] whitespace[43,44] percentage[44,46|44,45]integer whitespace[46,47] ident[47,50] whitespace[50,51] dimension[51,54|51,52|52,54]integer right-curly-bracket[54,55] whitespace[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,68] colon[68,69] ident[69,73] whitespace[73,74] percentage[74,76|74,75]integer whitespace[76,77] ident[77,83] right-curly-bracket[83,84] whitespace[84,85] ident[85,86] left-curly-bracket[86,87] ident[87,97] colon[97,98] url[98,108|102,107] whitespace[108,109] ident[109,113] whitespace[113,114] ident[114,117] whitespace[117,118] percentage[118,120|118,119]integer delim[120,121] ident[121,125] whitespace[125,126] ident[126,135] right-curly-bracket[135,136] whitespace[136,137] ident[137,138] left-curly-bracket[138,139] ident[139,143] colon[143,144] ident[144,148] whitespace[148,149] percentage[149,151|149,150]integer whitespace[151,152] ident[152,158] whitespace[158,159] dimension[159,162|159,160|160,162]integer right-curly-bracket[162,163] whitespace[163,164] ident[164,165] left-curly-bracket[165,166] ident[166,176] colon[176,177] ident[177,181] whitespace[181,182] percentage[182,184|182,183]integer whitespace[184,185] function[185,189|185,188] ident[189,192] right-parenthesis[192,193] right-curly-bracket[193,194] whitespace[194,195] ident[195,196] left-curly-bracket[196,197] ident[197,207] colon[207,208] ident[208,212] whitespace[212,213] percentage[213,215|213,214]integer whitespace[215,216] ident[216,219] whitespace[219,220] function[220,225|220,224] dimension[225,228|225,226|226,228]integer whitespace[228,229] delim[229,230] whitespace[230,231] percentage[231,233|231,232]integer right-parenthesis[233,234] right-curly-bracket[234,235] whitespace[235,236] ident[236,237] left-curly-bracket[237,238] ident[238,248] colon[248,249] ident[249,253] whitespace[253,254] percentage[254,256|254,255]integer whitespace[256,257] function[257,261|257,260] right-parenthesis[261,262] right-curly-bracket[262,263] whitespace[263,264] ident[264,265] left-curly-bracket[265,266] ident[266,276] colon[276,277] ident[277,281] whitespace[281,282] percentage[282,284|282,283]integer whitespace[284,285] ident[285,288] whitespace[288,289] function[289,298|289,297] dimension[298,301|298,299|299,301]integer right-parenthesis[301,302] right-curly-bracket[302,303] whitespace[303,304] ident[304,305] left-curly-bracket[305,306] ident[306,316] colon[316,317] ident[317,321] whitespace[321,322] percentage[322,324|322,323]integer whitespace[324,325] function[325,341|325,340] ident[341,344] comma[344,345] ident[345,349] right-parenthesis[349,350] right-curly-bracket[350,351] whitespace[351,352] ident[352,353] left-curly-bracket[353,354] ident[354,364] colon[364,365] function[365,381|365,380] ident[381,384] comma[384,385] ident[385,389] right-parenthesis[389,390] whitespace[390,391] percentage[391,393|391,392]integer whitespace[393,394] percentage[394,396|394,395]integer whitespace[396,397] ident[397,406] right-curly-bracket[406,407] whitespace[407,408] ident[408,409] left-curly-bracket[409,410] ident[410,420] colon[420,421] url[421,431|425,430] whitespace[431,432] ident[432,436] whitespace[436,437] percentage[437,439|437,438]integer comma[439,440] url[440,450|444,449] whitespace[450,451] ident[451,455] whitespace[455,456] percentage[456,458|456,457]integer whitespace[458,459] ident[459,462] right-curly-bracket[462,463] whitespace[463,464] end=464
```

## parses: tree

```
Stylesheet[0,464]
  rules[0]: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="background" name[2,12] value[13,24]
      value[0]: Ident[13,17] value="left"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Percentage[18,20] value=0 integer value[18,19]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,24] value="top"
  rules[1]: QualifiedRule[26,55] block[27,55]
    prelude: Ident[26,27] value="b"
    declarations: Declaration[28,54] name="background" name[28,38] value[39,54]
      value[0]: Ident[39,43] value="left"
      value[1]: Whitespace[43,44] value=" "
      value[2]: Percentage[44,46] value=0 integer value[44,45]
      value[3]: Whitespace[46,47] value=" "
      value[4]: Ident[47,50] value="top"
      value[5]: Whitespace[50,51] value=" "
      value[6]: Dimension[51,54] name="px" value=1 integer name[52,54] value[51,52]
  rules[2]: QualifiedRule[56,84] block[57,84]
    prelude: Ident[56,57] value="c"
    declarations: Declaration[58,83] name="background" name[58,68] value[69,83]
      value[0]: Ident[69,73] value="left"
      value[1]: Whitespace[73,74] value=" "
      value[2]: Percentage[74,76] value=0 integer value[74,75]
      value[3]: Whitespace[76,77] value=" "
      value[4]: Ident[77,83] value="bottom"
  rules[3]: QualifiedRule[85,136] block[86,136]
    prelude: Ident[85,86] value="d"
    declarations: Declaration[87,135] name="background" name[87,97] value[98,135]
      value[0]: Url[98,108] value="a.png" value[102,107]
      value[1]: Whitespace[108,109] value=" "
      value[2]: Ident[109,113] value="left"
      value[3]: Whitespace[113,114] value=" "
      value[4]: Ident[114,117] value="top"
      value[5]: Whitespace[117,118] value=" "
      value[6]: Percentage[118,120] value=0 integer value[118,119]
      value[7]: Delim[120,121] value="/"
      value[8]: Ident[121,125] value="auto"
      value[9]: Whitespace[125,126] value=" "
      value[10]: Ident[126,135] value="no-repeat"
  rules[4]: QualifiedRule[137,163] block[138,163]
    prelude: Ident[137,138] value="e"
    declarations: Declaration[139,162] name="mask" name[139,143] value[144,162]
      value[0]: Ident[144,148] value="left"
      value[1]: Whitespace[148,149] value=" "
      value[2]: Percentage[149,151] value=0 integer value[149,150]
      value[3]: Whitespace[151,152] value=" "
      value[4]: Ident[152,158] value="bottom"
      value[5]: Whitespace[158,159] value=" "
      value[6]: Dimension[159,162] name="px" value=2 integer name[160,162] value[159,160]
  rules[5]: QualifiedRule[164,194] block[165,194]
    prelude: Ident[164,165] value="f"
    declarations: Declaration[166,193] name="background" name[166,176] value[177,193]
      value[0]: Ident[177,181] value="left"
      value[1]: Whitespace[181,182] value=" "
      value[2]: Percentage[182,184] value=0 integer value[182,183]
      value[3]: Whitespace[184,185] value=" "
      value[4]: Function[185,193] name="var" name[185,188]
        value: Ident[189,192] value="--x"
  rules[6]: QualifiedRule[195,235] block[196,235]
    prelude: Ident[195,196] value="g"
    declarations: Declaration[197,234] name="background" name[197,207] value[208,234]
      value[0]: Ident[208,212] value="left"
      value[1]: Whitespace[212,213] value=" "
      value[2]: Percentage[213,215] value=0 integer value[213,214]
      value[3]: Whitespace[215,216] value=" "
      value[4]: Ident[216,219] value="top"
      value[5]: Whitespace[219,220] value=" "
      value[6]: Function[220,234] name="calc" name[220,224]
        value[0]: Dimension[225,228] name="px" value=1 integer name[226,228] value[225,226]
        value[1]: Whitespace[228,229] value=" "
        value[2]: Delim[229,230] value="+"
        value[3]: Whitespace[230,231] value=" "
        value[4]: Percentage[231,233] value=1 integer value[231,232]
  rules[7]: QualifiedRule[236,263] block[237,263]
    prelude: Ident[236,237] value="h"
    declarations: Declaration[238,262] name="background" name[238,248] value[249,262]
      value[0]: Ident[249,253] value="left"
      value[1]: Whitespace[253,254] value=" "
      value[2]: Percentage[254,256] value=0 integer value[254,255]
      value[3]: Whitespace[256,257] value=" "
      value[4]: Function[257,262] name="--f" name[257,260]
  rules[8]: QualifiedRule[264,303] block[265,303]
    prelude: Ident[264,265] value="i"
    declarations: Declaration[266,302] name="background" name[266,276] value[277,302]
      value[0]: Ident[277,281] value="left"
      value[1]: Whitespace[281,282] value=" "
      value[2]: Percentage[282,284] value=0 integer value[282,283]
      value[3]: Whitespace[284,285] value=" "
      value[4]: Ident[285,288] value="top"
      value[5]: Whitespace[288,289] value=" "
      value[6]: Function[289,302] name="-moz-foo" name[289,297]
        value: Dimension[298,301] name="px" value=1 integer name[299,301] value[298,299]
  rules[9]: QualifiedRule[304,351] block[305,351]
    prelude: Ident[304,305] value="j"
    declarations: Declaration[306,350] name="background" name[306,316] value[317,350]
      value[0]: Ident[317,321] value="left"
      value[1]: Whitespace[321,322] value=" "
      value[2]: Percentage[322,324] value=0 integer value[322,323]
      value[3]: Whitespace[324,325] value=" "
      value[4]: Function[325,350] name="linear-gradient" name[325,340]
        value[0]: Ident[341,344] value="red"
        value[1]: Comma[344,345] value=","
        value[2]: Ident[345,349] value="blue"
  rules[10]: QualifiedRule[352,407] block[353,407]
    prelude: Ident[352,353] value="k"
    declarations: Declaration[354,406] name="background" name[354,364] value[365,406]
      value[0]: Function[365,390] name="linear-gradient" name[365,380]
        value[0]: Ident[381,384] value="red"
        value[1]: Comma[384,385] value=","
        value[2]: Ident[385,389] value="blue"
      value[1]: Whitespace[390,391] value=" "
      value[2]: Percentage[391,393] value=0 integer value[391,392]
      value[3]: Whitespace[393,394] value=" "
      value[4]: Percentage[394,396] value=0 integer value[394,395]
      value[5]: Whitespace[396,397] value=" "
      value[6]: Ident[397,406] value="no-repeat"
  rules[11]: QualifiedRule[408,463] block[409,463]
    prelude: Ident[408,409] value="l"
    declarations: Declaration[410,462] name="background" name[410,420] value[421,462]
      value[0]: Url[421,431] value="a.png" value[425,430]
      value[1]: Whitespace[431,432] value=" "
      value[2]: Ident[432,436] value="left"
      value[3]: Whitespace[436,437] value=" "
      value[4]: Percentage[437,439] value=0 integer value[437,438]
      value[5]: Comma[439,440] value=","
      value[6]: Url[440,450] value="b.png" value[444,449]
      value[7]: Whitespace[450,451] value=" "
      value[8]: Ident[451,455] value="left"
      value[9]: Whitespace[455,456] value=" "
      value[10]: Percentage[456,458] value=0 integer value[456,457]
      value[11]: Whitespace[458,459] value=" "
      value[12]: Ident[459,462] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  background: left 0% top;
}
b {
  background: left 0% top 1px;
}
c {
  background: left 0% bottom;
}
d {
  background: url(a.png) left top 0%/auto no-repeat;
}
e {
  mask: left 0% bottom 2px;
}
f {
  background: left 0% var(--x);
}
g {
  background: left 0% top calc(1px + 1%);
}
h {
  background: left 0% --f();
}
i {
  background: left 0% top -moz-foo(1px);
}
j {
  background: left 0% linear-gradient(red, blue);
}
k {
  background: linear-gradient(red, blue) 0% 0% no-repeat;
}
l {
  background:
    url(a.png) left 0%,
    url(b.png) left 0% top;
}

```

## prints {"mode":"minify"}: code

```
a{background:left 0%top}b{background:left 0%top 1px}c{background:left 0%bottom}d{background:url(a.png)left top 0%/auto no-repeat}e{mask:left 0%bottom 2px}f{background:left 0%var(--x)}g{background:left 0%top calc(1px + 1%)}h{background:left 0%--f()}i{background:left 0%top -moz-foo(1px)}j{background:linear-gradient(red,blue)}k{background:linear-gradient(red,blue)no-repeat}l{background:url(a.png),url(b.png)left 0%top}
```

## prints {"mode":"copy"}: code

```
a{background:left 0% top}
b{background:left 0% top 1px}
c{background:left 0% bottom}
d{background:url(a.png) left top 0%/auto no-repeat}
e{mask:left 0% bottom 2px}
f{background:left 0% var(--x)}
g{background:left 0% top calc(1px + 1%)}
h{background:left 0% --f()}
i{background:left 0% top -moz-foo(1px)}
j{background:left 0% linear-gradient(red,blue)}
k{background:linear-gradient(red,blue) 0% 0% no-repeat}
l{background:url(a.png) left 0%,url(b.png) left 0% top}

```
