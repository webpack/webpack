## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,10] colon[10,11] whitespace[11,12] ident[12,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] whitespace[27,28] number[28,29]integer whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,44] whitespace[44,45] left-curly-bracket[45,46] whitespace[46,47] delim[47,48] ident[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,56] colon[56,57] whitespace[57,58] number[58,59]integer whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] delim[62,63] ident[63,64] whitespace[64,65] left-curly-bracket[65,66] whitespace[66,67] ident[67,71] colon[71,72] whitespace[72,73] dimension[73,76|73,74|74,76]integer whitespace[76,77] right-curly-bracket[77,78] whitespace[78,79] right-curly-bracket[79,80] whitespace[80,81] at-keyword[81,87|82,87] whitespace[87,88] ident[88,93] whitespace[93,94] left-curly-bracket[94,95] whitespace[95,96] delim[96,97] ident[97,98] whitespace[98,99] left-curly-bracket[99,100] whitespace[100,101] ident[101,105] colon[105,106] whitespace[106,107] dimension[107,110|107,108|108,110]integer whitespace[110,111] right-curly-bracket[111,112] whitespace[112,113] delim[113,114] ident[114,115] whitespace[115,116] left-curly-bracket[116,117] whitespace[117,118] ident[118,121] colon[121,122] whitespace[122,123] dimension[123,126|123,124|124,126]integer whitespace[126,127] right-curly-bracket[127,128] whitespace[128,129] right-curly-bracket[129,130] whitespace[130,131] delim[131,132] ident[132,133] whitespace[133,134] left-curly-bracket[134,135] whitespace[135,136] ident[136,139] colon[139,140] whitespace[140,141] number[141,142]integer whitespace[142,143] right-curly-bracket[143,144] whitespace[144,145] at-keyword[145,151|146,151] whitespace[151,152] ident[152,157] whitespace[157,158] left-curly-bracket[158,159] whitespace[159,160] delim[160,161] ident[161,162] whitespace[162,163] left-curly-bracket[163,164] whitespace[164,165] ident[165,169] colon[169,170] whitespace[170,171] number[171,172]integer whitespace[172,173] right-curly-bracket[173,174] whitespace[174,175] right-curly-bracket[175,176] whitespace[176,177] end=177
```

## parses: tree

```
Stylesheet[0,177]
  rules[0]: QualifiedRule[0,17] block[3,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,16] name="color" name[5,10] value[12,15]
      value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[18,31] block[21,31]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,20] value="b"
    prelude[2]: Whitespace[20,21] value=" "
    declarations: Declaration[23,30] name="top" name[23,26] value[28,29]
      value: Number[28,29] value=0 integer value[28,29]
  rules[2]: AtRule[32,80] name="media" name[33,38] block[45,80]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,44] value="print"
    prelude[2]: Whitespace[44,45] value=" "
    rules[0]: QualifiedRule[47,61] block[50,61]
      prelude[0]: Delim[47,48] value="."
      prelude[1]: Ident[48,49] value="c"
      prelude[2]: Whitespace[49,50] value=" "
      declarations: Declaration[52,60] name="left" name[52,56] value[58,59]
        value: Number[58,59] value=0 integer value[58,59]
    rules[1]: QualifiedRule[62,78] block[65,78]
      prelude[0]: Delim[62,63] value="."
      prelude[1]: Ident[63,64] value="d"
      prelude[2]: Whitespace[64,65] value=" "
      declarations: Declaration[67,77] name="left" name[67,71] value[73,76]
        value: Dimension[73,76] name="px" value=1 integer name[74,76] value[73,74]
  rules[3]: AtRule[81,130] name="media" name[82,87] block[94,130]
    prelude[0]: Whitespace[87,88] value=" "
    prelude[1]: Ident[88,93] value="print"
    prelude[2]: Whitespace[93,94] value=" "
    rules[0]: QualifiedRule[96,112] block[99,112]
      prelude[0]: Delim[96,97] value="."
      prelude[1]: Ident[97,98] value="d"
      prelude[2]: Whitespace[98,99] value=" "
      declarations: Declaration[101,111] name="left" name[101,105] value[107,110]
        value: Dimension[107,110] name="px" value=1 integer name[108,110] value[107,108]
    rules[1]: QualifiedRule[113,128] block[116,128]
      prelude[0]: Delim[113,114] value="."
      prelude[1]: Ident[114,115] value="e"
      prelude[2]: Whitespace[115,116] value=" "
      declarations: Declaration[118,127] name="top" name[118,121] value[123,126]
        value: Dimension[123,126] name="px" value=1 integer name[124,126] value[123,124]
  rules[4]: QualifiedRule[131,144] block[134,144]
    prelude[0]: Delim[131,132] value="."
    prelude[1]: Ident[132,133] value="b"
    prelude[2]: Whitespace[133,134] value=" "
    declarations: Declaration[136,143] name="top" name[136,139] value[141,142]
      value: Number[141,142] value=0 integer value[141,142]
  rules[5]: AtRule[145,176] name="media" name[146,151] block[158,176]
    prelude[0]: Whitespace[151,152] value=" "
    prelude[1]: Ident[152,157] value="print"
    prelude[2]: Whitespace[157,158] value=" "
    rules: QualifiedRule[160,174] block[163,174]
      prelude[0]: Delim[160,161] value="."
      prelude[1]: Ident[161,162] value="c"
      prelude[2]: Whitespace[162,163] value=" "
      declarations: Declaration[165,173] name="left" name[165,169] value[171,172]
        value: Number[171,172] value=0 integer value[171,172]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  top: 0;
}
@media print {
  .c {
    left: 0;
  }
  .d {
    left: 1px;
  }
}
@media print {
  .d {
    left: 1px;
  }
  .e {
    top: 1px;
  }
}
.b {
  top: 0;
}
@media print {
  .c {
    left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@media print{.d{left:1px}.e{top:1px}}.b{top:0}@media print{.c{left:0}}
```

## prints {"print":"cssMinify"}: code

```
.a{color:red}@media print{.d{left:1px}.e{top:1px}}.b{top:0}@media print{.c{left:0}}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a { color: red }\n.b { top: 0 }\n@media print { .c { left: 0 } .d { left: 1px } }\n@media print { .d { left: 1px } .e { top: 1px } }\n.b { top: 0 }\n@media print { .c { left: 0 } }\n"],"names":[],"mappings":"AAAA,aAEA,aAA8B,YACE,YAChC,SACA,aAAe"}
```

## prints {"mode":"copy"}: code

```
.a { color: red }
.b { top: 0 }
@media print { .c { left: 0 } .d { left: 1px } }
@media print { .d { left: 1px } .e { top: 1px } }
.b { top: 0 }
@media print { .c { left: 0 } }

```
