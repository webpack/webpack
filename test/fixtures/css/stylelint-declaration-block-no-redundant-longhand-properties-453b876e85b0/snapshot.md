## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,29] ident[29,45] colon[45,46] whitespace[46,47] ident[47,53] semicolon[53,54] whitespace[54,56] ident[56,72] colon[72,73] whitespace[73,74] ident[74,77] semicolon[77,78] whitespace[78,80] ident[80,98] colon[98,99] whitespace[99,100] dimension[100,103|100,101|101,103]integer semicolon[103,104] whitespace[104,106] ident[106,125] colon[125,126] whitespace[126,127] dimension[127,130|127,128|128,130]integer semicolon[130,131] whitespace[131,133] ident[133,150] colon[150,151] whitespace[151,152] dimension[152,155|152,153|153,155]integer semicolon[155,156] whitespace[156,158] ident[158,176] colon[176,177] whitespace[177,178] ident[178,183] semicolon[183,184] whitespace[184,186] ident[186,205] colon[205,206] whitespace[206,207] ident[207,213] semicolon[213,214] whitespace[214,216] ident[216,233] colon[233,234] whitespace[234,235] ident[235,241] semicolon[241,242] whitespace[242,244] ident[244,262] colon[262,263] whitespace[263,264] ident[264,269] semicolon[269,270] whitespace[270,272] ident[272,291] colon[291,292] whitespace[292,293] ident[293,297] semicolon[297,298] whitespace[298,300] ident[300,317] colon[317,318] whitespace[318,319] ident[319,325] semicolon[325,326] whitespace[326,327] right-curly-bracket[327,328] end=328
```

## parses: tree

```
Stylesheet[0,328]
  rules: QualifiedRule[0,328] block[2,328]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,26] name="border-top-width" name[5,21] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
    declarations[1]: Declaration[29,53] name="border-top-style" name[29,45] value[47,53]
      value: Ident[47,53] value="dotted"
    declarations[2]: Declaration[56,77] name="border-top-color" name[56,72] value[74,77]
      value: Ident[74,77] value="red"
    declarations[3]: Declaration[80,103] name="border-right-width" name[80,98] value[100,103]
      value: Dimension[100,103] name="px" value=2 integer name[101,103] value[100,101]
    declarations[4]: Declaration[106,130] name="border-bottom-width" name[106,125] value[127,130]
      value: Dimension[127,130] name="px" value=3 integer name[128,130] value[127,128]
    declarations[5]: Declaration[133,155] name="border-left-width" name[133,150] value[152,155]
      value: Dimension[152,155] name="px" value=4 integer name[153,155] value[152,153]
    declarations[6]: Declaration[158,183] name="border-right-style" name[158,176] value[178,183]
      value: Ident[178,183] value="solid"
    declarations[7]: Declaration[186,213] name="border-bottom-style" name[186,205] value[207,213]
      value: Ident[207,213] value="dashed"
    declarations[8]: Declaration[216,241] name="border-left-style" name[216,233] value[235,241]
      value: Ident[235,241] value="double"
    declarations[9]: Declaration[244,269] name="border-right-color" name[244,262] value[264,269]
      value: Ident[264,269] value="green"
    declarations[10]: Declaration[272,297] name="border-bottom-color" name[272,291] value[293,297]
      value: Ident[293,297] value="blue"
    declarations[11]: Declaration[300,325] name="border-left-color" name[300,317] value[319,325]
      value: Ident[319,325] value="yellow"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  border-top-style: dotted;
  border-top-color: red;
  border-right-width: 2px;
  border-bottom-width: 3px;
  border-left-width: 4px;
  border-right-style: solid;
  border-bottom-style: dashed;
  border-left-style: double;
  border-right-color: green;
  border-bottom-color: blue;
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
	border-top-style: dotted;
	border-top-color: red;
	border-right-width: 2px;
	border-bottom-width: 3px;
	border-left-width: 4px;
	border-right-style: solid;
	border-bottom-style: dashed;
	border-left-style: double;
	border-right-color: green;
	border-bottom-color: blue;
	border-left-color: yellow;
}
```
