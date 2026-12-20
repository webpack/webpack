## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,53|55,67|54,55|67,68]" open[42,69|43,47] text[69,70] close[70,77|72,76] text[77,79] attr[85,90|92,123|91,92|123,124]" open[79,125|80,84] text[125,126] close[126,133|128,132] text[133,135] attr[141,146|148,162|147,148|162,163]" open[135,164|136,140] text[164,165] close[165,172|167,171] text[172,174] attr[180,185|187,203|186,187|203,204]" open[174,205|175,179] text[205,206] close[206,213|208,212] text[213,214] close[214,220|216,219] text[220,221] end=221
```

## parses: tree

```
Document[0,221]
  childNodes: Element[0,220] name="svg" name[1,4] content[40,214] startTag[0,40] endTag[214,220]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,77] name="text" name[43,47] content[69,70] startTag[42,69] endTag[70,77]
      attributes: Attribute[48,68] name="style" value="font-size:24" name[48,53] value[55,67]
      childNodes: Text[69,70] value="a"
    childNodes[2]: Text[77,79] value="\n\t"
    childNodes[3]: Element[79,133] name="text" name[80,84] content[125,126] startTag[79,125] endTag[126,133]
      attributes: Attribute[85,124] name="style" value="letter-spacing:2;word-spacing:3" name[85,90] value[92,123]
      childNodes: Text[125,126] value="b"
    childNodes[4]: Text[133,135] value="\n\t"
    childNodes[5]: Element[135,172] name="text" name[136,140] content[164,165] startTag[135,164] endTag[165,172]
      attributes: Attribute[141,163] name="style" value="font-size:24px" name[141,146] value[148,162]
      childNodes: Text[164,165] value="c"
    childNodes[6]: Text[172,174] value="\n\t"
    childNodes[7]: Element[174,213] name="text" name[175,179] content[205,206] startTag[174,205] endTag[206,213]
      attributes: Attribute[180,204] name="style" value="letter-spacing:0" name[180,185] value[187,203]
      childNodes: Text[205,206] value="d"
    childNodes[8]: Text[213,214] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<text style="font-size:24">a</text>
	<text style="letter-spacing:2;word-spacing:3">b</text>
	<text style="font-size:24px">c</text>
	<text style="letter-spacing:0">d</text>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text style="font-size:24">a</text><text style="letter-spacing:2;word-spacing:3">b</text><text font-size="24px">c</text><text letter-spacing="0">d</text></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<text style="font-size:24">a</text>
	<text style="letter-spacing:2;word-spacing:3">b</text>
	<text style="font-size:24px">c</text>
	<text style="letter-spacing:0">d</text>
</svg>

```
