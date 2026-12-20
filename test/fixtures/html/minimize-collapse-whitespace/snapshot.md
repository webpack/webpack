## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,41] open[41,48|42,47] text[48,63] close[63,71|65,70] text[71,72] close[72,79|74,78] text[79,80] open[80,86|81,85] text[86,88] open[88,91|89,90] text[91,101] open[101,104|102,103] text[104,109] close[109,113|111,112] text[113,130] close[130,134|132,133] text[134,136] open[136,141|137,140] text[141,159] close[159,165|161,164] text[165,167] open[167,172|168,171] open[172,178|173,177] text[178,191] close[191,198|193,197] close[198,204|200,203] text[204,206] open[206,216|207,215] text[216,229] close[229,240|231,239] text[240,242] open[242,245|243,244] warning[246,247]:invalid-first-character-of-tag-name text[245,264] close[264,268|266,267] text[268,270] open[270,273|271,272] text[273,280] close[280,284|282,283] text[284,286] open[286,289|287,288] text[289,303] close[303,307|305,306] text[307,309] open[309,314|310,313] open[314,320|315,319] text[320,336] close[336,343|338,342] close[343,349|345,348] text[349,350] close[350,357|352,356] text[357,358] close[358,365|360,364] text[365,366] end=366
```

## parses: tree

```
Document[0,366]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,366] name="html" name[17,21] content[32,366] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,72] name="head" name[34,38] content[39,72] startTag[33,39]
      childNodes[0]: Text[39,41] value="\n\t"
      childNodes[1]: Element[41,71] name="title" name[42,47] content[48,63] startTag[41,48] endTag[63,71]
        childNodes: Text[48,63] value="Collapse   test"
      childNodes[2]: Text[71,72] value="\n"
    childNodes[1]: Text[79,80] value="\n"
    childNodes[2]: Element[80,366] name="body" name[81,85] content[86,366] startTag[80,86]
      childNodes[0]: Text[86,88] value="\n\t"
      childNodes[1]: Element[88,134] name="p" name[89,90] content[91,130] startTag[88,91] endTag[130,134]
        childNodes[0]: Text[91,101] value="Hello     "
        childNodes[1]: Element[101,113] name="b" name[102,103] content[104,109] startTag[101,104] endTag[109,113]
          childNodes: Text[104,109] value="world"
        childNodes[2]: Text[113,130] value="\t &   friends"
      childNodes[2]: Text[134,136] value="\n\t"
      childNodes[3]: Element[136,165] name="pre" name[137,140] content[141,159] startTag[136,141] endTag[159,165]
        childNodes: Text[141,159] value="  kept\n   verbatim"
      childNodes[4]: Text[165,167] value="\n\t"
      childNodes[5]: Element[167,204] name="pre" name[168,171] content[172,198] startTag[167,172] endTag[198,204]
        childNodes: Element[172,198] name="span" name[173,177] content[178,191] startTag[172,178] endTag[191,198]
          childNodes: Text[178,191] value="also     kept"
      childNodes[6]: Text[204,206] value="\n\t"
      childNodes[7]: Element[206,240] name="textarea" name[207,215] content[216,229] startTag[206,216] endTag[229,240]
        childNodes: Text[216,229] value="  kept  too  "
      childNodes[8]: Text[240,242] value="\n\t"
      childNodes[9]: Element[242,268] name="p" name[243,244] content[245,264] startTag[242,245] endTag[264,268]
        childNodes: Text[245,264] value="<%=   template   %>"
      childNodes[10]: Text[268,270] value="\n\t"
      childNodes[11]: Element[270,284] name="p" name[271,272] content[273,280] startTag[270,273] endTag[280,284]
        childNodes: Text[273,280] value="one\ttab"
      childNodes[12]: Text[284,286] value="\n\t"
      childNodes[13]: Element[286,307] name="p" name[287,288] content[289,303] startTag[286,289] endTag[303,307]
        childNodes: Text[289,303] value="already spaced"
      childNodes[14]: Text[307,309] value="\n\t"
      childNodes[15]: Element[309,349] name="svg" svg name[310,313] content[314,343] startTag[309,314] endTag[343,349]
        childNodes: Element[314,343] name="text" svg name[315,319] content[320,336] startTag[314,320] endTag[336,343]
          childNodes: Text[320,336] value="foreign     text"
      childNodes[16]: Text[349,366] value="\n\n\n"
```

## parses: errors

```
warning[246,247]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en"><head>
	<title>Collapse   test</title>
</head>
<body>
	<p>Hello     <b>world</b>	 &amp;   friends</p>
	<pre>  kept
   verbatim</pre>
	<pre><span>also     kept</span></pre>
	<textarea>  kept  too  </textarea>
	<p><%=   template   %></p>
	<p>one	tab</p>
	<p>already spaced</p>
	<svg><text>foreign     text</text></svg>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><title>Collapse   test</title></head><body>
	<p>Hello     <b>world</b>	 &   friends</p>
	<pre>  kept
   verbatim</pre>
	<pre><span>also     kept</span></pre>
	<textarea>  kept  too  </textarea>
	<p><%=   template   %></p>
	<p>one	tab</p>
	<p>already spaced</p>
	<svg><text>foreign     text</text></svg>


</body></html>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<!doctype html><html lang=en><head><title>Collapse test</title></head><body> <p>Hello <b>world</b> & friends</p> <pre>  kept
   verbatim</pre> <pre><span>also     kept</span></pre> <textarea>  kept  too  </textarea> <p><%=   template   %></p> <p>one tab</p> <p>already spaced</p> <svg><text>foreign text</text></svg> </body></html>
```

## prints {"mode":"minify","collapseWhitespace":"smart"}: code

```
<!doctype html><html lang=en><head><title>Collapse test</title></head><body><p>Hello <b>world</b> & friends<pre>  kept
   verbatim</pre><pre><span>also     kept</span></pre> <textarea>  kept  too  </textarea><p><%=   template   %><p>one tab<p>already spaced</p> <svg><text>foreign text</text></svg></body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
	<title>Collapse   test</title>
</head>
<body>
	<p>Hello     <b>world</b>	 &amp;   friends</p>
	<pre>  kept
   verbatim</pre>
	<pre><span>also     kept</span></pre>
	<textarea>  kept  too  </textarea>
	<p><%=   template   %></p>
	<p>one	tab</p>
	<p>already spaced</p>
	<svg><text>foreign     text</text></svg>
</body>
</html>

```
