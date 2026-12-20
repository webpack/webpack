## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,29] ident[29,45] colon[45,46] whitespace[46,47] ident[47,53] semicolon[53,54] whitespace[54,56] ident[56,72] colon[72,73] whitespace[73,74] ident[74,77] semicolon[77,78] whitespace[78,80] ident[80,98] colon[98,99] whitespace[99,100] dimension[100,103|100,101|101,103]integer semicolon[103,104] whitespace[104,106] ident[106,124] colon[124,125] whitespace[125,126] ident[126,131] semicolon[131,132] whitespace[132,134] ident[134,152] colon[152,153] whitespace[153,154] ident[154,159] semicolon[159,160] whitespace[160,162] ident[162,181] colon[181,182] whitespace[182,183] dimension[183,186|183,184|184,186]integer semicolon[186,187] whitespace[187,189] ident[189,208] colon[208,209] whitespace[209,210] ident[210,216] semicolon[216,217] whitespace[217,219] ident[219,238] colon[238,239] whitespace[239,240] ident[240,244] semicolon[244,245] whitespace[245,247] ident[247,264] colon[264,265] whitespace[265,266] dimension[266,269|266,267|267,269]integer semicolon[269,270] whitespace[270,272] ident[272,289] colon[289,290] whitespace[290,291] ident[291,297] semicolon[297,298] whitespace[298,300] ident[300,317] colon[317,318] whitespace[318,319] ident[319,325] semicolon[325,326] whitespace[326,327] right-curly-bracket[327,328] end=328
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
    declarations[4]: Declaration[106,131] name="border-right-style" name[106,124] value[126,131]
      value: Ident[126,131] value="solid"
    declarations[5]: Declaration[134,159] name="border-right-color" name[134,152] value[154,159]
      value: Ident[154,159] value="green"
    declarations[6]: Declaration[162,186] name="border-bottom-width" name[162,181] value[183,186]
      value: Dimension[183,186] name="px" value=3 integer name[184,186] value[183,184]
    declarations[7]: Declaration[189,216] name="border-bottom-style" name[189,208] value[210,216]
      value: Ident[210,216] value="dashed"
    declarations[8]: Declaration[219,244] name="border-bottom-color" name[219,238] value[240,244]
      value: Ident[240,244] value="blue"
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
  border-right-width: 2px;
  border-right-style: solid;
  border-right-color: green;
  border-bottom-width: 3px;
  border-bottom-style: dashed;
  border-bottom-color: blue;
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
	border-right-width: 2px;
	border-right-style: solid;
	border-right-color: green;
	border-bottom-width: 3px;
	border-bottom-style: dashed;
	border-bottom-color: blue;
	border-left-width: 4px;
	border-left-style: double;
	border-left-color: yellow;
}
```
