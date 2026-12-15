## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] whitespace[27,29] ident[29,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] whitespace[53,55] ident[55,74] colon[74,75] whitespace[75,76] dimension[76,79|76,77|77,79]integer semicolon[79,80] whitespace[80,82] ident[82,99] colon[99,100] whitespace[100,101] dimension[101,104|101,102|102,104]integer semicolon[104,105] whitespace[105,107] ident[107,123] colon[123,124] whitespace[124,125] ident[125,131] semicolon[131,132] whitespace[132,134] ident[134,152] colon[152,153] whitespace[153,154] ident[154,159] semicolon[159,160] whitespace[160,162] ident[162,181] colon[181,182] whitespace[182,183] ident[183,189] semicolon[189,190] whitespace[190,192] ident[192,209] colon[209,210] whitespace[210,211] ident[211,217] semicolon[217,218] whitespace[218,220] ident[220,236] colon[236,237] whitespace[237,238] ident[238,241] semicolon[241,242] whitespace[242,244] ident[244,262] colon[262,263] whitespace[263,264] ident[264,269] semicolon[269,270] whitespace[270,272] ident[272,291] colon[291,292] whitespace[292,293] ident[293,297] semicolon[297,298] whitespace[298,300] ident[300,317] colon[317,318] whitespace[318,319] ident[319,325] semicolon[325,326] whitespace[326,327] right-curly-bracket[327,328] end=328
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
    declarations[4]: Declaration[107,131] name="border-top-style" name[107,123] value[125,131]
      value: Ident[125,131] value="dotted"
    declarations[5]: Declaration[134,159] name="border-right-style" name[134,152] value[154,159]
      value: Ident[154,159] value="solid"
    declarations[6]: Declaration[162,189] name="border-bottom-style" name[162,181] value[183,189]
      value: Ident[183,189] value="dashed"
    declarations[7]: Declaration[192,217] name="border-left-style" name[192,209] value[211,217]
      value: Ident[211,217] value="double"
    declarations[8]: Declaration[220,241] name="border-top-color" name[220,236] value[238,241]
      value: Ident[238,241] value="red"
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
  border-right-width: 2px;
  border-bottom-width: 3px;
  border-left-width: 4px;
  border-top-style: dotted;
  border-right-style: solid;
  border-bottom-style: dashed;
  border-left-style: double;
  border-top-color: red;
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
	border-right-width: 2px;
	border-bottom-width: 3px;
	border-left-width: 4px;
	border-top-style: dotted;
	border-right-style: solid;
	border-bottom-style: dashed;
	border-left-style: double;
	border-top-color: red;
	border-right-color: green;
	border-bottom-color: blue;
	border-left-color: yellow;
}
```
