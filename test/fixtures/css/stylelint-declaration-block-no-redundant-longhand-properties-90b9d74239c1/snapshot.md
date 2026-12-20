## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,29] ident[29,48] colon[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] whitespace[54,56] ident[56,74] colon[74,75] whitespace[75,76] dimension[76,79|76,77|77,79]integer semicolon[79,80] whitespace[80,82] ident[82,99] colon[99,100] whitespace[100,101] dimension[101,104|101,102|102,104]integer semicolon[104,105] whitespace[105,107] ident[107,123] colon[123,124] whitespace[124,125] ident[125,131] semicolon[131,132] whitespace[132,134] ident[134,150] colon[150,151] whitespace[151,152] ident[152,155] semicolon[155,156] whitespace[156,158] ident[158,177] colon[177,178] whitespace[178,179] ident[179,185] semicolon[185,186] whitespace[186,188] ident[188,207] colon[207,208] whitespace[208,209] ident[209,213] semicolon[213,214] whitespace[214,216] ident[216,234] colon[234,235] whitespace[235,236] ident[236,241] semicolon[241,242] whitespace[242,244] ident[244,262] colon[262,263] whitespace[263,264] ident[264,269] semicolon[269,270] whitespace[270,272] ident[272,289] colon[289,290] whitespace[290,291] ident[291,297] semicolon[297,298] whitespace[298,300] ident[300,317] colon[317,318] whitespace[318,319] ident[319,325] semicolon[325,326] whitespace[326,327] right-curly-bracket[327,328] end=328
```

## parses: tree

```
Stylesheet[0,328]
  rules: QualifiedRule[0,328] block[2,328]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,26] name="border-top-width" name[5,21] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
    declarations[1]: Declaration[29,53] name="border-bottom-width" name[29,48] value[50,53]
      value: Dimension[50,53] name="px" value=3 integer name[51,53] value[50,51]
    declarations[2]: Declaration[56,79] name="border-right-width" name[56,74] value[76,79]
      value: Dimension[76,79] name="px" value=2 integer name[77,79] value[76,77]
    declarations[3]: Declaration[82,104] name="border-left-width" name[82,99] value[101,104]
      value: Dimension[101,104] name="px" value=4 integer name[102,104] value[101,102]
    declarations[4]: Declaration[107,131] name="border-top-style" name[107,123] value[125,131]
      value: Ident[125,131] value="dotted"
    declarations[5]: Declaration[134,155] name="border-top-color" name[134,150] value[152,155]
      value: Ident[152,155] value="red"
    declarations[6]: Declaration[158,185] name="border-bottom-style" name[158,177] value[179,185]
      value: Ident[179,185] value="dashed"
    declarations[7]: Declaration[188,213] name="border-bottom-color" name[188,207] value[209,213]
      value: Ident[209,213] value="blue"
    declarations[8]: Declaration[216,241] name="border-right-style" name[216,234] value[236,241]
      value: Ident[236,241] value="solid"
    declarations[9]: Declaration[244,269] name="border-right-color" name[244,262] value[264,269]
      value: Ident[264,269] value="green"
    declarations[10]: Declaration[272,297] name="border-left-style" name[272,289] value[291,297]
      value: Ident[291,297] value="double"
    declarations[11]: Declaration[300,325] name="border-left-color" name[300,317] value[319,325]
      value: Ident[319,325] value="yellow"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  border-bottom-width: 3px;
  border-right-width: 2px;
  border-left-width: 4px;
  border-top-style: dotted;
  border-top-color: red;
  border-bottom-style: dashed;
  border-bottom-color: blue;
  border-right-style: solid;
  border-right-color: green;
  border-left-style: double;
  border-left-color: yellow;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:1px 2px 3px 4px;border-style:dotted solid dashed double;border-color:red green blue#ff0}
```

## prints {"mode":"copy"}: code

```
a {
	border-top-width: 1px;
	border-bottom-width: 3px;
	border-right-width: 2px;
	border-left-width: 4px;
	border-top-style: dotted;
	border-top-color: red;
	border-bottom-style: dashed;
	border-bottom-color: blue;
	border-right-style: solid;
	border-right-color: green;
	border-left-style: double;
	border-left-color: yellow;
}
```
