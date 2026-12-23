## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer whitespace[12,13] number[13,15]integer whitespace[15,16] number[16,18]number semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] number[33,34]integer whitespace[34,35] number[35,37]integer whitespace[37,38] number[38,40]integer whitespace[40,41] number[41,43]number semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] whitespace[46,47] ident[47,48] whitespace[48,49] left-curly-bracket[49,50] whitespace[50,51] ident[51,56] colon[56,57] whitespace[57,58] number[58,60]number whitespace[60,61] number[61,63]integer whitespace[63,64] number[64,66]number semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] whitespace[69,70] ident[70,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,74] ident[74,79] colon[79,80] whitespace[80,81] number[81,82]integer whitespace[82,83] number[83,85]integer comment[85,90|87,88|85,87]/* delim[90,91] semicolon[91,92] whitespace[92,93] right-curly-bracket[93,94] whitespace[94,95] ident[95,96] whitespace[96,97] left-curly-bracket[97,98] whitespace[98,99] ident[99,104] colon[104,105] whitespace[105,106] number[106,107]integer dimension[107,112|107,110|110,112]number semicolon[112,113] whitespace[113,114] right-curly-bracket[114,115] whitespace[115,116] ident[116,117] whitespace[117,118] left-curly-bracket[118,119] whitespace[119,120] ident[120,125] colon[125,126] whitespace[126,127] number[127,128]integer number[128,130]integer dimension[130,135|130,133|133,135]number semicolon[135,136] whitespace[136,137] right-curly-bracket[137,138] whitespace[138,139] ident[139,140] whitespace[140,141] left-curly-bracket[141,142] whitespace[142,143] ident[143,150] colon[150,151] whitespace[151,152] ident[152,154] comment[154,159|156,157|154,156]/* number[159,161]integer semicolon[161,162] whitespace[162,163] right-curly-bracket[163,164] whitespace[164,165] delim[165,166] ident[166,170] delim[170,171] ident[171,172] whitespace[172,173] left-curly-bracket[173,174] whitespace[174,175] ident[175,180] colon[180,181] whitespace[181,182] ident[182,185] semicolon[185,186] whitespace[186,187] right-curly-bracket[187,188] whitespace[188,189] end=189
```

## parses: tree

```
Stylesheet[0,189]
  rules[0]: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="scale" name[4,9] value[11,18]
      value[0]: Number[11,12] value=0 integer value[11,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Number[13,15] value=-1 integer value[13,15]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Number[16,18] value=0.5 value[16,18]
  rules[1]: QualifiedRule[22,46] block[24,46]
    prelude[0]: Ident[22,23] value="b"
    prelude[1]: Whitespace[23,24] value=" "
    declarations: Declaration[26,43] name="scale" name[26,31] value[33,43]
      value[0]: Number[33,34] value=0 integer value[33,34]
      value[1]: Whitespace[34,35] value=" "
      value[2]: Number[35,37] value=-1 integer value[35,37]
      value[3]: Whitespace[37,38] value=" "
      value[4]: Number[38,40] value=-2 integer value[38,40]
      value[5]: Whitespace[40,41] value=" "
      value[6]: Number[41,43] value=0.5 value[41,43]
  rules[2]: QualifiedRule[47,69] block[49,69]
    prelude[0]: Ident[47,48] value="c"
    prelude[1]: Whitespace[48,49] value=" "
    declarations: Declaration[51,66] name="scale" name[51,56] value[58,66]
      value[0]: Number[58,60] value=0.5 value[58,60]
      value[1]: Whitespace[60,61] value=" "
      value[2]: Number[61,63] value=-1 integer value[61,63]
      value[3]: Whitespace[63,64] value=" "
      value[4]: Number[64,66] value=0.5 value[64,66]
  rules[3]: QualifiedRule[70,94] block[72,94]
    prelude[0]: Ident[70,71] value="d"
    prelude[1]: Whitespace[71,72] value=" "
    declarations: Declaration[74,91] name="width" name[74,79] value[81,91]
      value[0]: Number[81,82] value=0 integer value[81,82]
      value[1]: Whitespace[82,83] value=" "
      value[2]: Number[83,85] value=-1 integer value[83,85]
      value[3]: Delim[90,91] value="%"
  rules[4]: QualifiedRule[95,115] block[97,115]
    prelude[0]: Ident[95,96] value="e"
    prelude[1]: Whitespace[96,97] value=" "
    declarations: Declaration[99,112] name="inset" name[99,104] value[106,112]
      value[0]: Number[106,107] value=0 integer value[106,107]
      value[1]: Dimension[107,112] name="px" value=-0.5 name[110,112] value[107,110]
  rules[5]: QualifiedRule[116,138] block[118,138]
    prelude[0]: Ident[116,117] value="f"
    prelude[1]: Whitespace[117,118] value=" "
    declarations: Declaration[120,135] name="inset" name[120,125] value[127,135]
      value[0]: Number[127,128] value=0 integer value[127,128]
      value[1]: Number[128,130] value=-1 integer value[128,130]
      value[2]: Dimension[130,135] name="px" value=-0.5 name[133,135] value[130,133]
  rules[6]: QualifiedRule[139,164] block[141,164]
    prelude[0]: Ident[139,140] value="g"
    prelude[1]: Whitespace[140,141] value=" "
    declarations: Declaration[143,161] name="content" name[143,150] value[152,161]
      value[0]: Ident[152,154] value="p0"
      value[1]: Number[159,161] value=-1 integer value[159,161]
  rules[7]: QualifiedRule[165,188] block[173,188]
    prelude[0]: Delim[165,166] value="."
    prelude[1]: Ident[166,170] value="p0-1"
    prelude[2]: Delim[170,171] value="."
    prelude[3]: Ident[171,172] value="c"
    prelude[4]: Whitespace[172,173] value=" "
    declarations: Declaration[175,185] name="color" name[175,180] value[182,185]
      value: Ident[182,185] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 0 -1 0.5;
}
b {
  scale: 0 -1 -2 0.5;
}
c {
  scale: 0.5 -1 0.5;
}
d {
  width: 0 -1/*c*/%;
}
e {
  inset: 0 -0.5px;
}
f {
  inset: 0 -1 -0.5px;
}
g {
  content: p0/*c*/-1;
}
.p0-1.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{scale:0-1 .5}b{scale:0-1-2 .5}c{scale:.5-1 .5}d{width:0-1 %}e{inset:0-.5px}f{inset:0-1-.5px}g{content:p0 -1}.p0-1.c{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{scale:0-1 .5}b{scale:0-1-2 .5}c{scale:.5-1 .5}d{width:0-1 %}e{top:0;right:-.5px;bottom:0;left:-.5px}f{top:0;right:-1;bottom:-.5px;left:-1}g{content:p0 -1}.p0-1.c{color:red}
```

## prints {"mode":"copy"}: code

```
a { scale: 0 -1 .5; }
b { scale: 0 -1 -2 .5; }
c { scale: .5 -1 .5; }
d { width: 0 -1/*c*/%; }
e { inset: 0-.5px; }
f { inset: 0-1-.5px; }
g { content: p0/*c*/-1; }
.p0-1.c { color: red; }

```
