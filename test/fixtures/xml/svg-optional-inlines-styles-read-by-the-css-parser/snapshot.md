## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,52] comment[52,225|61,222|52,61]<![CDATA[ text[225,227] close[227,235|229,234] text[235,237] attr[243,248|250,251|249,250|251,252]" attr[253,258|260,261|259,260|261,262]" attr[263,269|271,272|270,271|272,273]" open[237,275|238,242|273,274]/ text[275,277] attr[283,288|290,293|289,290|293,294]" attr[295,301|303,307|302,303|307,308]" attr[309,314|316,317|315,316|317,318]" attr[319,325|327,328|326,327|328,329]" attr[330,335|337,358|336,337|358,359]" open[277,361|278,282|359,360]/ text[361,362] close[362,368|364,367] text[368,369] end=369
```

## parses: tree

```
Document[0,369]
  childNodes: Element[0,368] name="svg" name[1,4] content[40,362] startTag[0,40] endTag[362,368]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,235] name="style" name[43,48] content[49,227] startTag[42,49] endTag[227,235]
      childNodes: Text[49,227] value="\n\t\t<!--\n\t\t.\\61 { fill: red /* note */ url(#p) }\n\t\t.b:FIRST-CHILD, [data-x=\"<\"] { stroke: r\\65 d !IMPORTANT; 1x: 1 }\n\t\trect:not( .c ) { opacity: calc(1 - .5) }\n\t\t-->\n\t"
    childNodes[2]: Text[235,237] value="\n\t"
    childNodes[3]: Element[237,275] name="rect" selfClosing name[238,242] content[275,275] startTag[237,275]
      attributes[0]: Attribute[243,252] name="class" value="a" name[243,248] value[250,251]
      attributes[1]: Attribute[253,262] name="width" value="1" name[253,258] value[260,261]
      attributes[2]: Attribute[263,273] name="height" value="1" name[263,269] value[271,272]
    childNodes[4]: Text[275,277] value="\n\t"
    childNodes[5]: Element[277,361] name="rect" selfClosing name[278,282] content[361,361] startTag[277,361]
      attributes[0]: Attribute[283,294] name="class" value="b c" name[283,288] value[290,293]
      attributes[1]: Attribute[295,308] name="data-x" value="<" name[295,301] value[303,307]
      attributes[2]: Attribute[309,318] name="width" value="2" name[309,314] value[316,317]
      attributes[3]: Attribute[319,329] name="height" value="1" name[319,325] value[327,328]
      attributes[4]: Attribute[330,359] name="style" value="f\\69ll: blue; opacity" name[330,335] value[337,358]
    childNodes[6]: Text[361,362] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>
		&lt;!--
		.\61 { fill: red /* note */ url(#p) }
		.b:FIRST-CHILD, [data-x="&lt;"] { stroke: r\65 d !IMPORTANT; 1x: 1 }
		rect:not( .c ) { opacity: calc(1 - .5) }
		--&gt;
	</style>
	<rect class="a" width="1" height="1"/>
	<rect
  class="b c" data-x="&lt;" width="2" height="1" style="f\69ll: blue; opacity"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>
		&lt;!--
		.\61 { fill: red /* note */ url(#p) }
		.b:FIRST-CHILD, [data-x="&lt;"] { stroke: r\65 d !IMPORTANT; 1x: 1 }
		rect:not( .c ) { opacity: calc(1 - .5) }
		--&gt;
	</style>
	<rect class="a" width="1" height="1"/>
	<rect class="b c" data-x="&lt;" width="2" height="1" style="f\69ll: blue; opacity"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red   url(#p);opacity:calc(1 - .5)"/><rect class="c" data-x="&lt;" width="2" height="1" style="stroke:r\65 d!important;fill:blue"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>
		<![CDATA[<!--
		.\61 { fill: red /* note */ url(#p) }
		.b:FIRST-CHILD, [data-x="<"] { stroke: r\65 d !IMPORTANT; 1x: 1 }
		rect:not( .c ) { opacity: calc(1 - .5) }
		-->]]>
	</style>
	<rect class="a" width="1" height="1"/>
	<rect class="b c" data-x="&lt;" width="2" height="1" style="f\69ll: blue; opacity"/>
</svg>

```
