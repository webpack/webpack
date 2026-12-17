## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,31] open[31,34|32,33] open[34,37|35,36] text[37,46] close[46,50|48,49] close[50,54|52,53] text[54,60] open[60,64|61,63] open[64,68|65,67] text[68,72] close[72,77|74,76] close[77,82|79,81] text[82,88] open[88,93|89,92] open[93,96|94,95] text[96,107] close[107,111|109,110] close[111,117|113,116] text[117,119] open[119,122|120,121] open[122,128|123,127] text[128,139] close[139,146|141,145] close[146,150|148,149] text[150,156] close[156,163|158,162] text[163,164] close[164,171|166,170] text[171,172] end=172
```

## parses: tree

```
Document[0,172]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,172] name="html" name[17,21] content[22,172] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[23,172] name="body" name[24,28] content[29,172] startTag[23,29]
      childNodes[0]: Text[29,31] value="\n\t"
      childNodes[1]: Element[31,54] name="b" name[32,33] content[34,50] startTag[31,34] endTag[50,54]
        childNodes: Element[34,50] name="p" name[35,36] content[37,46] startTag[34,37] endTag[46,50]
          childNodes: Text[37,46] value="paragraph"
      childNodes[2]: Text[54,60] value="tail\n\t"
      childNodes[3]: Element[60,82] name="em" name[61,63] content[64,77] startTag[60,64] endTag[77,82]
        childNodes: Element[64,77] name="li" name[65,67] content[68,72] startTag[64,68] endTag[72,77]
          childNodes: Text[68,72] value="item"
      childNodes[4]: Text[82,88] value="rest\n\t"
      childNodes[5]: Element[88,117] name="div" name[89,92] content[93,111] startTag[88,93] endTag[111,117]
        childNodes: Element[93,111] name="p" name[94,95] content[96,107] startTag[93,96] endTag[107,111]
          childNodes: Text[96,107] value="kept anyway"
      childNodes[6]: Text[117,119] value="\n\t"
      childNodes[7]: Element[119,150] name="b" name[120,121] content[122,146] startTag[119,122] endTag[146,150]
        childNodes: Element[122,146] name="span" name[123,127] content[128,139] startTag[122,128] endTag[139,146]
          childNodes: Text[128,139] value="not special"
      childNodes[8]: Text[150,172] value="after\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<body>
	<b><p>paragraph</p></b>tail
	<em><li>item</li></em>rest
	<div><p>kept anyway</p></div>
	<b><span>not special</span></b>after
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
	<b><p>paragraph</p></b>tail
	<em><li>item</li></em>rest
	<div><p>kept anyway</div>
	<b><span>not special</span></b>after


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<body>
	<b><p>paragraph</p></b>tail
	<em><li>item</li></em>rest
	<div><p>kept anyway</p></div>
	<b><span>not special</span></b>after
</body>
</html>

```
