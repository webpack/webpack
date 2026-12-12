## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[58,60|62,65|61,62|65,66]" open[42,68|43,57|66,67]/ text[68,70] attr[86,88|90,94|89,90|94,95]" open[70,97|71,85|95,96]/ text[97,99] attr[105,107|109,115|108,109|115,116]" attr[117,122|124,125|123,124|125,126]" attr[127,133|135,136|134,135|136,137]" open[99,138|100,104] text[138,141] attr[150,163|165,169|164,165|169,170]" attr[171,177|179,199|178,179|199,200]" attr[201,204|206,208|205,206|208,209]" open[141,211|142,149|209,210]/ text[211,213] close[213,220|215,219] text[220,221] close[221,227|223,226] text[227,228] end=228
```

## parses: tree

```
Document[0,228]
  childNodes: Element[0,227] name="svg" name[1,4] content[40,221] startTag[0,40] endTag[221,227]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,68] name="linearGradient" selfClosing name[43,57] content[68,68] startTag[42,68]
      attributes: Attribute[58,66] name="id" value="red" name[58,60] value[62,65]
    childNodes[2]: Text[68,70] value="\n\t"
    childNodes[3]: Element[70,97] name="linearGradient" selfClosing name[71,85] content[97,97] startTag[70,97]
      attributes: Attribute[86,95] name="id" value="blue" name[86,88] value[90,94]
    childNodes[4]: Text[97,99] value="\n\t"
    childNodes[5]: Element[99,220] name="rect" name[100,104] content[138,213] startTag[99,138] endTag[213,220]
      attributes[0]: Attribute[105,116] name="id" value="unused" name[105,107] value[109,115]
      attributes[1]: Attribute[117,126] name="width" value="1" name[117,122] value[124,125]
      attributes[2]: Attribute[127,137] name="height" value="1" name[127,133] value[135,136]
      childNodes[0]: Text[138,141] value="\n\t\t"
      childNodes[1]: Element[141,211] name="animate" selfClosing name[142,149] content[211,211] startTag[141,211]
        attributes[0]: Attribute[150,170] name="attributeName" value="fill" name[150,163] value[165,169]
        attributes[1]: Attribute[171,200] name="values" value="url(#red);url(#blue)" name[171,177] value[179,199]
        attributes[2]: Attribute[201,209] name="dur" value="1s" name[201,204] value[206,208]
      childNodes[2]: Text[211,213] value="\n\t"
    childNodes[6]: Text[220,221] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<linearGradient id="red"/>
	<linearGradient id="blue"/>
	<rect id="unused" width="1" height="1">
		<animate attributeName="fill" values="url(#red);url(#blue)" dur="1s"/>
	</rect>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient id="red"/><linearGradient id="blue"/><rect id="unused" width="1" height="1">
		<animate attributeName="fill" values="url(#red);url(#blue)" dur="1s"/>
	</rect></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<linearGradient id="red"/>
	<linearGradient id="blue"/>
	<rect id="unused" width="1" height="1">
		<animate attributeName="fill" values="url(#red);url(#blue)" dur="1s"/>
	</rect>
</svg>

```
