## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,31] open[31,38|32,37] text[38,41] open[41,50|42,49] open[50,60|51,59] text[60,70] close[70,81|72,80] close[81,91|83,90] text[91,94] open[94,98|95,97] open[98,102|99,101] open[102,112|103,111] open[112,115|113,114] text[115,122] close[122,126|124,125] close[126,137|128,136] close[137,142|139,141] close[142,147|144,146] text[147,149] close[149,157|151,156] text[157,158] close[158,165|160,164] text[165,166] close[166,173|168,172] text[173,174] end=174
```

## parses: tree

```
Document[0,174]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,174] name="html" name[17,21] content[22,174] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[23,174] name="body" name[24,28] content[29,174] startTag[23,29]
      childNodes[0]: Text[29,31] value="\n\t"
      childNodes[1]: Element[31,157] name="table" name[32,37] content[38,149] startTag[31,38] endTag[149,157]
        childNodes[0]: Text[38,41] value="\n\t\t"
        childNodes[1]: Element[41,91] name="caption" name[42,49] content[50,81] startTag[41,50] endTag[81,91]
          childNodes: Element[50,81] name="template" name[51,59] content[60,70] startTag[50,60] endTag[70,81]
            content: DocumentFragment[0,0]
              childNodes: Text[60,70] value="in-caption"
        childNodes[2]: Text[91,94] value="\n\t\t"
        childNodes[3]: Element[94,149] name="tbody" name[95,97] content[98,149]
          childNodes[0]: Element[94,142] name="tr" name[95,97] content[98,142] startTag[94,98]
            childNodes: Element[98,142] name="td" name[99,101] content[102,137] startTag[98,102] endTag[137,142]
              childNodes: Element[102,137] name="template" name[103,111] content[112,126] startTag[102,112] endTag[126,137]
                content: DocumentFragment[0,0]
                  childNodes: Element[112,126] name="p" name[113,114] content[115,122] startTag[112,115] endTag[122,126]
                    childNodes: Text[115,122] value="in-cell"
          childNodes[1]: Text[147,149] value="\n\t"
      childNodes[2]: Text[157,174] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<body>
	<table>
		<caption><template>in-caption</template></caption>
		<tr><td><template><p>in-cell</p></template></td></tr>
	</table>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
	<table>
		<caption><template>in-caption</template></caption>
		<tr><td><template><p>in-cell</template></tr>
	</table>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<body>
	<table>
		<caption><template>in-caption</template></caption>
		<tr><td><template><p>in-cell</p></template></td></tr>
	</table>
</body>
</html>

```
