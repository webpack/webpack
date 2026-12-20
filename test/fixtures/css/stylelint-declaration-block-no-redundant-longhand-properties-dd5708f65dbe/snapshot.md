## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,29] ident[29,45] colon[45,46] whitespace[46,47] ident[47,53] semicolon[53,54] whitespace[54,56] ident[56,72] colon[72,73] whitespace[73,74] ident[74,77] semicolon[77,78] whitespace[78,80] ident[80,99] colon[99,100] whitespace[100,101] dimension[101,104|101,102|102,104]integer semicolon[104,105] whitespace[105,107] ident[107,126] colon[126,127] whitespace[127,128] ident[128,134] semicolon[134,135] whitespace[135,137] ident[137,156] colon[156,157] whitespace[157,158] ident[158,162] semicolon[162,163] whitespace[163,165] ident[165,183] colon[183,184] whitespace[184,185] dimension[185,188|185,186|186,188]integer semicolon[188,189] whitespace[189,191] ident[191,209] colon[209,210] whitespace[210,211] ident[211,216] semicolon[216,217] whitespace[217,219] ident[219,237] colon[237,238] whitespace[238,239] ident[239,244] semicolon[244,245] whitespace[245,247] ident[247,264] colon[264,265] whitespace[265,266] dimension[266,269|266,267|267,269]integer semicolon[269,270] whitespace[270,272] ident[272,289] colon[289,290] whitespace[290,291] ident[291,297] semicolon[297,298] whitespace[298,300] ident[300,317] colon[317,318] whitespace[318,319] ident[319,325] semicolon[325,326] whitespace[326,327] right-curly-bracket[327,328] end=328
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
    declarations[3]: Declaration[80,104] name="border-bottom-width" name[80,99] value[101,104]
      value: Dimension[101,104] name="px" value=3 integer name[102,104] value[101,102]
    declarations[4]: Declaration[107,134] name="border-bottom-style" name[107,126] value[128,134]
      value: Ident[128,134] value="dashed"
    declarations[5]: Declaration[137,162] name="border-bottom-color" name[137,156] value[158,162]
      value: Ident[158,162] value="blue"
    declarations[6]: Declaration[165,188] name="border-right-width" name[165,183] value[185,188]
      value: Dimension[185,188] name="px" value=2 integer name[186,188] value[185,186]
    declarations[7]: Declaration[191,216] name="border-right-style" name[191,209] value[211,216]
      value: Ident[211,216] value="solid"
    declarations[8]: Declaration[219,244] name="border-right-color" name[219,237] value[239,244]
      value: Ident[239,244] value="green"
    declarations[9]: Declaration[247,269] name="border-left-width" name[247,264] value[266,269]
      value: Dimension[266,269] name="px" value=4 integer name[267,269] value[266,267]
    declarations[10]: Declaration[272,297] name="border-left-style" name[272,289] value[291,297]
      value: Ident[291,297] value="double"
    declarations[11]: Declaration[300,325] name="border-left-color" name[300,317] value[319,325]
      value: Ident[319,325] value="yellow"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  border-top-style: dotted;
  border-top-color: red;
  border-bottom-width: 3px;
  border-bottom-style: dashed;
  border-bottom-color: blue;
  border-right-width: 2px;
  border-right-style: solid;
  border-right-color: green;
  border-left-width: 4px;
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
	border-top-style: dotted;
	border-top-color: red;
	border-bottom-width: 3px;
	border-bottom-style: dashed;
	border-bottom-color: blue;
	border-right-width: 2px;
	border-right-style: solid;
	border-right-color: green;
	border-left-width: 4px;
	border-left-style: double;
	border-left-color: yellow;
}
```
