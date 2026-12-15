## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,18] colon[18,19] whitespace[19,20] ident[20,27] whitespace[27,28] delim[28,29] whitespace[29,30] ident[30,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] delim[40,41] ident[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,58] colon[58,59] whitespace[59,60] ident[60,67] whitespace[67,68] delim[68,69] whitespace[69,70] ident[70,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] delim[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,98] colon[98,99] whitespace[99,100] function[100,104|100,103] ident[104,107] right-parenthesis[107,108] whitespace[108,109] function[109,113|109,112] ident[113,116] right-parenthesis[116,117] whitespace[117,118] delim[118,119] whitespace[119,120] dimension[120,123|120,121|121,123]integer whitespace[123,124] dimension[124,127|124,125|125,127]integer whitespace[127,128] right-curly-bracket[128,129] whitespace[129,130] delim[130,131] ident[131,132] whitespace[132,133] left-curly-bracket[133,134] whitespace[134,135] ident[135,148] colon[148,149] whitespace[149,150] dimension[150,153|150,151|151,153]integer whitespace[153,154] dimension[154,157|154,155|155,157]integer whitespace[157,158] delim[158,159] whitespace[159,160] function[160,164|160,163] ident[164,167] right-parenthesis[167,168] whitespace[168,169] function[169,173|169,172] ident[173,176] right-parenthesis[176,177] whitespace[177,178] right-curly-bracket[178,179] whitespace[179,180] delim[180,181] ident[181,182] whitespace[182,183] left-curly-bracket[183,184] whitespace[184,185] ident[185,198] colon[198,199] whitespace[199,200] function[200,204|200,203] ident[204,207] right-parenthesis[207,208] whitespace[208,209] function[209,213|209,212] ident[213,216] right-parenthesis[216,217] whitespace[217,218] delim[218,219] whitespace[219,220] function[220,224|220,223] ident[224,227] right-parenthesis[227,228] whitespace[228,229] function[229,233|229,232] ident[233,236] right-parenthesis[236,237] whitespace[237,238] right-curly-bracket[238,239] whitespace[239,240] end=240
```

## parses: tree

```
Stylesheet[0,240]
  rules[0]: QualifiedRule[0,39] block[3,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,38] name="border-radius" name[5,18] value[20,37]
      value[0]: Ident[20,27] value="inherit"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Delim[28,29] value="/"
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,37] value="inherit"
  rules[1]: QualifiedRule[40,79] block[43,79]
    prelude[0]: Delim[40,41] value="."
    prelude[1]: Ident[41,42] value="b"
    prelude[2]: Whitespace[42,43] value=" "
    declarations: Declaration[45,78] name="border-radius" name[45,58] value[60,77]
      value[0]: Ident[60,67] value="initial"
      value[1]: Whitespace[67,68] value=" "
      value[2]: Delim[68,69] value="/"
      value[3]: Whitespace[69,70] value=" "
      value[4]: Ident[70,77] value="initial"
  rules[2]: QualifiedRule[80,129] block[83,129]
    prelude[0]: Delim[80,81] value="."
    prelude[1]: Ident[81,82] value="c"
    prelude[2]: Whitespace[82,83] value=" "
    declarations: Declaration[85,128] name="border-radius" name[85,98] value[100,127]
      value[0]: Function[100,108] name="var" name[100,103]
        value: Ident[104,107] value="--x"
      value[1]: Whitespace[108,109] value=" "
      value[2]: Function[109,117] name="var" name[109,112]
        value: Ident[113,116] value="--x"
      value[3]: Whitespace[117,118] value=" "
      value[4]: Delim[118,119] value="/"
      value[5]: Whitespace[119,120] value=" "
      value[6]: Dimension[120,123] name="px" value=1 integer name[121,123] value[120,121]
      value[7]: Whitespace[123,124] value=" "
      value[8]: Dimension[124,127] name="px" value=1 integer name[125,127] value[124,125]
  rules[3]: QualifiedRule[130,179] block[133,179]
    prelude[0]: Delim[130,131] value="."
    prelude[1]: Ident[131,132] value="d"
    prelude[2]: Whitespace[132,133] value=" "
    declarations: Declaration[135,178] name="border-radius" name[135,148] value[150,177]
      value[0]: Dimension[150,153] name="px" value=1 integer name[151,153] value[150,151]
      value[1]: Whitespace[153,154] value=" "
      value[2]: Dimension[154,157] name="px" value=1 integer name[155,157] value[154,155]
      value[3]: Whitespace[157,158] value=" "
      value[4]: Delim[158,159] value="/"
      value[5]: Whitespace[159,160] value=" "
      value[6]: Function[160,168] name="var" name[160,163]
        value: Ident[164,167] value="--x"
      value[7]: Whitespace[168,169] value=" "
      value[8]: Function[169,177] name="var" name[169,172]
        value: Ident[173,176] value="--x"
  rules[4]: QualifiedRule[180,239] block[183,239]
    prelude[0]: Delim[180,181] value="."
    prelude[1]: Ident[181,182] value="e"
    prelude[2]: Whitespace[182,183] value=" "
    declarations: Declaration[185,238] name="border-radius" name[185,198] value[200,237]
      value[0]: Function[200,208] name="var" name[200,203]
        value: Ident[204,207] value="--x"
      value[1]: Whitespace[208,209] value=" "
      value[2]: Function[209,217] name="var" name[209,212]
        value: Ident[213,216] value="--x"
      value[3]: Whitespace[217,218] value=" "
      value[4]: Delim[218,219] value="/"
      value[5]: Whitespace[219,220] value=" "
      value[6]: Function[220,228] name="var" name[220,223]
        value: Ident[224,227] value="--x"
      value[7]: Whitespace[228,229] value=" "
      value[8]: Function[229,237] name="var" name[229,232]
        value: Ident[233,236] value="--x"
```

## prints {"mode":"beautify"}: code

```
.a {
  border-radius: inherit / inherit;
}
.b {
  border-radius: initial / initial;
}
.c {
  border-radius: var(--x) var(--x) / 1px 1px;
}
.d {
  border-radius: 1px 1px / var(--x) var(--x);
}
.e {
  border-radius: var(--x) var(--x) / var(--x) var(--x);
}

```

## prints {"mode":"minify"}: code

```
.a{border-radius:inherit/inherit}.b{border-radius:initial/initial}.c{border-radius:var(--x)var(--x)/1px 1px}.d{border-radius:1px 1px/var(--x)var(--x)}.e{border-radius:var(--x)var(--x)/var(--x)var(--x)}
```

## prints {"mode":"copy"}: code

```
.a { border-radius: inherit / inherit }
.b { border-radius: initial / initial }
.c { border-radius: var(--x) var(--x) / 1px 1px }
.d { border-radius: 1px 1px / var(--x) var(--x) }
.e { border-radius: var(--x) var(--x) / var(--x) var(--x) }

```
