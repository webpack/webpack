## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,62] attr[70,72|74,76|73,74|76,77]" attr[78,80|82,84|81,82|84,85]" attr[86,88|90,96|89,90|96,97]" open[62,98|63,69] text[98,101] attr[110,112|114,119|113,114|119,120]" attr[121,134|136,137|135,136|137,138]" attr[139,144|146,158|145,146|158,159]" attr[160,163|165,169|164,165|169,170]" attr[171,177|179,183|178,179|183,184]" open[101,186|102,109|184,185]/ text[186,188] close[188,197|190,196] text[197,199] attr[207,209|211,213|210,211|213,214]" attr[215,217|219,221|218,219|221,222]" open[199,223|200,206] text[223,226] attr[235,237|239,245|238,239|245,246]" attr[247,260|262,263|261,262|263,264]" attr[265,270|272,354|271,272|354,355]" attr[356,359|361,365|360,361|365,366]" attr[367,373|375,379|374,375|379,380]" open[226,382|227,234|380,381]/ text[382,384] close[384,393|386,392] text[393,394] close[394,400|396,399] text[400,401] end=401
```

## parses: tree

```
Document[0,401]
  childNodes: Element[0,400] name="svg" name[1,4] content[60,394] startTag[0,60] endTag[394,400]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 24 24" name[40,47] value[49,58]
    childNodes[0]: Text[60,62] value="\n\t"
    childNodes[1]: Element[62,197] name="circle" name[63,69] content[98,188] startTag[62,98] endTag[188,197]
      attributes[0]: Attribute[70,77] name="cx" value="12" name[70,72] value[74,76]
      attributes[1]: Attribute[78,85] name="cy" value="12" name[78,80] value[82,84]
      attributes[2]: Attribute[86,97] name="id" value="unused" name[86,88] value[90,96]
      childNodes[0]: Text[98,101] value="\n\t\t"
      childNodes[1]: Element[101,186] name="animate" selfClosing name[102,109] content[186,186] startTag[101,186]
        attributes[0]: Attribute[110,120] name="id" value="first" name[110,112] value[114,119]
        attributes[1]: Attribute[121,138] name="attributeName" value="r" name[121,134] value[136,137]
        attributes[2]: Attribute[139,159] name="begin" value="0;second.end" name[139,144] value[146,158]
        attributes[3]: Attribute[160,170] name="dur" value="1.2s" name[160,163] value[165,169]
        attributes[4]: Attribute[171,184] name="values" value="0;11" name[171,177] value[179,183]
      childNodes[2]: Text[186,188] value="\n\t"
    childNodes[2]: Text[197,199] value="\n\t"
    childNodes[3]: Element[199,393] name="circle" name[200,206] content[223,384] startTag[199,223] endTag[384,393]
      attributes[0]: Attribute[207,214] name="cx" value="12" name[207,209] value[211,213]
      attributes[1]: Attribute[215,222] name="cy" value="12" name[215,217] value[219,221]
      childNodes[0]: Text[223,226] value="\n\t\t"
      childNodes[1]: Element[226,382] name="animate" selfClosing name[227,234] content[382,382] startTag[226,382]
        attributes[0]: Attribute[235,246] name="id" value="second" name[235,237] value[239,245]
        attributes[1]: Attribute[247,264] name="attributeName" value="r" name[247,260] value[262,263]
        attributes[2]: Attribute[265,355] name="begin" value="first.begin+0.2s; first.repeat(1) ; click; 1.5s; wallclock(2003-01-01T10:00:00.5Z)" name[265,270] value[272,354]
        attributes[3]: Attribute[356,366] name="dur" value="1.2s" name[356,359] value[361,365]
        attributes[4]: Attribute[367,380] name="values" value="0;11" name[367,373] value[375,379]
      childNodes[2]: Text[382,384] value="\n\t"
    childNodes[4]: Text[393,394] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
	<circle cx="12" cy="12" id="unused">
		<animate
  id="first" attributeName="r" begin="0;second.end" dur="1.2s" values="0;11"
/>
	</circle>
	<circle cx="12" cy="12">
		<animate
  id="second" attributeName="r"
  begin="first.begin+0.2s; first.repeat(1) ; click; 1.5s; wallclock(2003-01-01T10:00:00.5Z)"
  dur="1.2s" values="0;11"
/>
	</circle>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12">
		<animate id="a" attributeName="r" begin="0;b.end" dur="1.2s" values="0;11"/>
	</circle><circle cx="12" cy="12">
		<animate id="b" attributeName="r" begin="a.begin+0.2s; a.repeat(1) ; click; 1.5s; wallclock(2003-01-01T10:00:00.5Z)" dur="1.2s" values="0;11"/>
	</circle></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
	<circle cx="12" cy="12" id="unused">
		<animate id="first" attributeName="r" begin="0;second.end" dur="1.2s" values="0;11"/>
	</circle>
	<circle cx="12" cy="12">
		<animate id="second" attributeName="r" begin="first.begin+0.2s; first.repeat(1) ; click; 1.5s; wallclock(2003-01-01T10:00:00.5Z)" dur="1.2s" values="0;11"/>
	</circle>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
	<circle cx="12" cy="12" id="unused">
		<animate id="first" attributeName="r" begin="0;second.end" dur="1.2s" values="0;11"/>
	</circle>
	<circle cx="12" cy="12">
		<animate id="second" attributeName="r" begin="first.begin+0.2s; first.repeat(1) ; click; 1.5s; wallclock(2003-01-01T10:00:00.5Z)" dur="1.2s" values="0;11"/>
	</circle>
</svg>

```
