## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,29] ident[29,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] whitespace[53,55] ident[55,74] colon[74,75] whitespace[75,76] dimension[76,79|76,77|77,79]integer semicolon[79,80] whitespace[80,82] ident[82,99] colon[99,100] whitespace[100,101] dimension[101,104|101,102|102,104]integer semicolon[104,105] whitespace[105,107] ident[107,123] colon[123,124] whitespace[124,125] ident[125,128] semicolon[128,129] whitespace[129,131] ident[131,149] colon[149,150] whitespace[150,151] ident[151,156] semicolon[156,157] whitespace[157,159] ident[159,178] colon[178,179] whitespace[179,180] ident[180,184] semicolon[184,185] whitespace[185,187] ident[187,204] colon[204,205] whitespace[205,206] ident[206,212] semicolon[212,213] whitespace[213,215] ident[215,231] colon[231,232] whitespace[232,233] ident[233,239] semicolon[239,240] whitespace[240,242] ident[242,260] colon[260,261] whitespace[261,262] ident[262,267] semicolon[267,268] whitespace[268,270] ident[270,289] colon[289,290] whitespace[290,291] ident[291,297] semicolon[297,298] whitespace[298,300] ident[300,317] colon[317,318] whitespace[318,319] ident[319,325] semicolon[325,326] whitespace[326,327] right-curly-bracket[327,328] end=328
```

## parses: tree

```
Stylesheet[0,328]
  rules: QualifiedRule[0,328] block[2,328]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,26] name="border-top-width" name[5,21] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
    declarations[1]: Declaration[29,52] name="border-right-width" name[29,47] value[49,52]
      value: Dimension[49,52] name="px" value=2 integer name[50,52] value[49,50]
    declarations[2]: Declaration[55,79] name="border-bottom-width" name[55,74] value[76,79]
      value: Dimension[76,79] name="px" value=3 integer name[77,79] value[76,77]
    declarations[3]: Declaration[82,104] name="border-left-width" name[82,99] value[101,104]
      value: Dimension[101,104] name="px" value=4 integer name[102,104] value[101,102]
    declarations[4]: Declaration[107,128] name="border-top-color" name[107,123] value[125,128]
      value: Ident[125,128] value="red"
    declarations[5]: Declaration[131,156] name="border-right-color" name[131,149] value[151,156]
      value: Ident[151,156] value="green"
    declarations[6]: Declaration[159,184] name="border-bottom-color" name[159,178] value[180,184]
      value: Ident[180,184] value="blue"
    declarations[7]: Declaration[187,212] name="border-left-color" name[187,204] value[206,212]
      value: Ident[206,212] value="yellow"
    declarations[8]: Declaration[215,239] name="border-top-style" name[215,231] value[233,239]
      value: Ident[233,239] value="dotted"
    declarations[9]: Declaration[242,267] name="border-right-style" name[242,260] value[262,267]
      value: Ident[262,267] value="solid"
    declarations[10]: Declaration[270,297] name="border-bottom-style" name[270,289] value[291,297]
      value: Ident[291,297] value="dashed"
    declarations[11]: Declaration[300,325] name="border-left-style" name[300,317] value[319,325]
      value: Ident[319,325] value="double"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  border-right-width: 2px;
  border-bottom-width: 3px;
  border-left-width: 4px;
  border-top-color: red;
  border-right-color: green;
  border-bottom-color: blue;
  border-left-color: yellow;
  border-top-style: dotted;
  border-right-style: solid;
  border-bottom-style: dashed;
  border-left-style: double;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:1px 2px 3px 4px;border-color:red green blue#ff0;border-style:dotted solid dashed double}
```

## prints {"mode":"copy"}: code

```
a {
	border-top-width: 1px;
	border-right-width: 2px;
	border-bottom-width: 3px;
	border-left-width: 4px;
	border-top-color: red;
	border-right-color: green;
	border-bottom-color: blue;
	border-left-color: yellow;
	border-top-style: dotted;
	border-right-style: solid;
	border-bottom-style: dashed;
	border-left-style: double;
}
```
