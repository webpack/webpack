## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,7] colon[7,8] ident[8,14] whitespace[14,15] ident[15,25] whitespace[25,26] number[26,29]integer whitespace[29,30] ident[30,39] whitespace[39,40] dimension[40,44|40,42|42,44]integer delim[44,45] number[45,46]integer whitespace[46,47] ident[47,52] semicolon[52,53] ident[53,64] colon[64,65] number[65,66]integer right-curly-bracket[66,67] delim[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,74] colon[74,75] ident[75,81] whitespace[81,82] ident[82,88] whitespace[88,89] ident[89,95] whitespace[95,96] ident[96,102] whitespace[102,103] dimension[103,107|103,105|105,107]integer whitespace[107,108] ident[108,113] semicolon[113,114] ident[114,125] colon[125,126] number[126,127]integer right-curly-bracket[127,128] delim[128,129] ident[129,130] left-curly-bracket[130,131] ident[131,135] colon[135,136] dimension[136,140|136,138|138,140]integer whitespace[140,141] ident[141,146] comma[146,147] string[147,156|148,155] semicolon[156,157] ident[157,168] colon[168,169] number[169,170]integer right-curly-bracket[170,171] delim[171,172] ident[172,173] left-curly-bracket[173,174] ident[174,178] colon[178,179] ident[179,186] whitespace[186,187] dimension[187,192|187,189|189,192]integer whitespace[192,193] ident[193,203] whitespace[203,204] number[204,207]integer whitespace[207,208] ident[208,217] whitespace[217,218] dimension[218,222|218,220|220,222]integer whitespace[222,223] ident[223,228] semicolon[228,229] ident[229,240] colon[240,241] number[241,242]integer right-curly-bracket[242,243] end=243
```

## parses: tree

```
Stylesheet[0,243]
  rules[0]: QualifiedRule[0,67] block[2,67]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,52] name="font" name[3,7] value[8,52]
      value[0]: Ident[8,14] value="italic"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,25] value="small-caps"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Number[26,29] value=700 integer value[26,29]
      value[5]: Whitespace[29,30] value=" "
      value[6]: Ident[30,39] value="condensed"
      value[7]: Whitespace[39,40] value=" "
      value[8]: Dimension[40,44] name="px" value=12 integer name[42,44] value[40,42]
      value[9]: Delim[44,45] value="/"
      value[10]: Number[45,46] value=1 integer value[45,46]
      value[11]: Whitespace[46,47] value=" "
      value[12]: Ident[47,52] value="serif"
    declarations[1]: Declaration[53,66] name="line-height" name[53,64] value[65,66]
      value: Number[65,66] value=2 integer value[65,66]
  rules[1]: QualifiedRule[67,128] block[69,128]
    prelude[0]: Delim[67,68] value="."
    prelude[1]: Ident[68,69] value="b"
    declarations[0]: Declaration[70,113] name="font" name[70,74] value[75,113]
      value[0]: Ident[75,81] value="normal"
      value[1]: Whitespace[81,82] value=" "
      value[2]: Ident[82,88] value="normal"
      value[3]: Whitespace[88,89] value=" "
      value[4]: Ident[89,95] value="normal"
      value[5]: Whitespace[95,96] value=" "
      value[6]: Ident[96,102] value="normal"
      value[7]: Whitespace[102,103] value=" "
      value[8]: Dimension[103,107] name="px" value=12 integer name[105,107] value[103,105]
      value[9]: Whitespace[107,108] value=" "
      value[10]: Ident[108,113] value="serif"
    declarations[1]: Declaration[114,127] name="line-height" name[114,125] value[126,127]
      value: Number[126,127] value=2 integer value[126,127]
  rules[2]: QualifiedRule[128,171] block[130,171]
    prelude[0]: Delim[128,129] value="."
    prelude[1]: Ident[129,130] value="c"
    declarations[0]: Declaration[131,156] name="font" name[131,135] value[136,156]
      value[0]: Dimension[136,140] name="px" value=12 integer name[138,140] value[136,138]
      value[1]: Whitespace[140,141] value=" "
      value[2]: Ident[141,146] value="serif"
      value[3]: Comma[146,147] value=","
      value[4]: String[147,156] value="inherit" value[148,155]
    declarations[1]: Declaration[157,170] name="line-height" name[157,168] value[169,170]
      value: Number[169,170] value=2 integer value[169,170]
  rules[3]: QualifiedRule[171,243] block[173,243]
    prelude[0]: Delim[171,172] value="."
    prelude[1]: Ident[172,173] value="d"
    declarations[0]: Declaration[174,228] name="font" name[174,178] value[179,228]
      value[0]: Ident[179,186] value="oblique"
      value[1]: Whitespace[186,187] value=" "
      value[2]: Dimension[187,192] name="deg" value=10 integer name[189,192] value[187,189]
      value[3]: Whitespace[192,193] value=" "
      value[4]: Ident[193,203] value="small-caps"
      value[5]: Whitespace[203,204] value=" "
      value[6]: Number[204,207] value=700 integer value[204,207]
      value[7]: Whitespace[207,208] value=" "
      value[8]: Ident[208,217] value="condensed"
      value[9]: Whitespace[217,218] value=" "
      value[10]: Dimension[218,222] name="px" value=12 integer name[220,222] value[218,220]
      value[11]: Whitespace[222,223] value=" "
      value[12]: Ident[223,228] value="serif"
    declarations[1]: Declaration[229,242] name="line-height" name[229,240] value[241,242]
      value: Number[241,242] value=2 integer value[241,242]
```

## prints {"mode":"beautify"}: code

```
.a {
  font: italic small-caps 700 condensed 12px/1 serif;
  line-height: 2;
}
.b {
  font: normal normal normal normal 12px serif;
  line-height: 2;
}
.c {
  font:
    12px serif,
    "inherit";
  line-height: 2;
}
.d {
  font: oblique 10deg small-caps 700 condensed 12px serif;
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{font:italic small-caps 700 condensed 12px/2 serif}.b{font:12px/2 serif}.c{font:12px/2 serif,"inherit"}.d{font:oblique 10deg small-caps 700 condensed 12px/2 serif}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{font:italic small-caps 700 condensed 12px/2 serif}.b{font:12px/2 serif}.c{font:12px/2 serif,"inherit"}.d{font:oblique 10deg small-caps 700 condensed 12px/2 serif}
```

## prints {"mode":"copy"}: code

```
.a{font:italic small-caps 700 condensed 12px/1 serif;line-height:2}.b{font:normal normal normal normal 12px serif;line-height:2}.c{font:12px serif,"inherit";line-height:2}.d{font:oblique 10deg small-caps 700 condensed 12px serif;line-height:2}
```
