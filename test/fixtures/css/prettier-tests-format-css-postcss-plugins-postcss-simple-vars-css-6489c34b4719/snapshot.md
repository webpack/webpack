## tokenizes: tokens

```
ident[0,16] colon[16,17] whitespace[17,18] delim[18,19] delim[19,20] left-parenthesis[20,21] ident[21,26] right-parenthesis[26,27] ident[27,32] semicolon[32,33] whitespace[33,34] ident[34,50] colon[50,51] whitespace[51,52] delim[52,53] delim[53,54] left-parenthesis[54,55] ident[55,60] right-parenthesis[60,61] ident[61,66] whitespace[66,67] ident[67,75] semicolon[75,76] whitespace[76,77] ident[77,82] colon[82,83] whitespace[83,84] delim[84,85] at-keyword[85,91|86,91] semicolon[91,92] whitespace[92,93] ident[93,97] colon[97,98] whitespace[98,99] percentage[99,103|99,102]integer whitespace[103,104] delim[104,105] ident[105,115] semicolon[115,116] whitespace[116,117] ident[117,133] colon[133,134] whitespace[134,135] function[135,142|135,141] at-keyword[142,153|143,153] comma[153,154] whitespace[154,155] percentage[155,158|155,157]integer right-parenthesis[158,159] semicolon[159,160] whitespace[160,161] ident[161,167] colon[167,168] whitespace[168,169] dimension[169,172|169,170|170,172]integer whitespace[172,173] ident[173,178] whitespace[178,179] function[179,183|179,182] ident[183,197] right-parenthesis[197,198] semicolon[198,199] whitespace[199,200] ident[200,205] colon[205,206] whitespace[206,207] delim[207,208] left-parenthesis[208,209] ident[209,214] right-parenthesis[214,215] ident[215,220] semicolon[220,221] whitespace[221,222] ident[222,227] colon[227,228] whitespace[228,229] delim[229,230] delim[230,231] left-parenthesis[231,232] ident[232,237] right-parenthesis[237,238] whitespace[238,239] ident[239,247] semicolon[247,248] whitespace[248,249] ident[249,254] colon[254,255] whitespace[255,256] delim[256,257] delim[257,258] left-parenthesis[258,259] ident[259,264] right-parenthesis[264,265] ident[265,273] semicolon[273,274] whitespace[274,275] end=275
```

## parses: tree

```
Stylesheet[0,275]
```

## parses: errors

```
error[275,275]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
background-color: $$(style)Color;
background-color: $$(style)Color Color122;
color: @@color;
font: 100% $font-stack;
background-color: darken(@link-color, 10%);
border: 1px solid var(--border-color);
color: $(style)color;
color: @@(style) color123;
color: @@(style)color123;

```
