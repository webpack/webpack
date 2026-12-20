## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,78|50,51|78,79]" open[42,81|43,47|79,80]/ text[81,83] attr[89,90|92,122|91,92|122,123]" open[83,125|84,88|123,124]/ text[125,127] attr[133,134|136,159|135,136|159,160]" open[127,162|128,132|160,161]/ text[162,164] attr[170,171|173,188|172,173|188,189]" open[164,191|165,169|189,190]/ text[191,193] attr[199,200|202,213|201,202|213,214]" open[193,216|194,198|214,215]/ text[216,218] attr[224,225|227,258|226,227|258,259]" open[218,261|219,223|259,260]/ text[261,263] attr[269,270|272,291|271,272|291,292]" open[263,294|264,268|292,293]/ text[294,296] attr[302,303|305,328|304,305|328,329]" open[296,331|297,301|329,330]/ text[331,332] close[332,338|334,337] text[338,339] end=339
```

## parses: tree

```
Document[0,339]
  childNodes: Element[0,338] name="svg" name[1,4] content[40,332] startTag[0,40] endTag[332,338]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,81] name="path" selfClosing name[43,47] content[81,81] startTag[42,81]
      attributes: Attribute[48,79] name="d" value="M10 50 L20 50 L30 50 L40 50" name[48,49] value[51,78]
    childNodes[2]: Text[81,83] value="\n\t"
    childNodes[3]: Element[83,125] name="path" selfClosing name[84,88] content[125,125] startTag[83,125]
      attributes: Attribute[89,123] name="d" value="M10 50 V60 V70 m5 0 v-2.5 -2.5" name[89,90] value[92,122]
    childNodes[4]: Text[125,127] value="\n\t"
    childNodes[5]: Element[127,162] name="path" selfClosing name[128,132] content[162,162] startTag[127,162]
      attributes: Attribute[133,160] name="d" value="M10 50 h30 -30 v1.5 1.5" name[133,134] value[136,159]
    childNodes[6]: Text[162,164] value="\n\t"
    childNodes[7]: Element[164,191] name="path" selfClosing name[165,169] content[191,191] startTag[164,191]
      attributes: Attribute[170,189] name="d" value="M10 50 h0.1 0.2" name[170,171] value[173,188]
    childNodes[8]: Text[191,193] value="\n\t"
    childNodes[9]: Element[193,216] name="path" selfClosing name[194,198] content[216,216] startTag[193,216]
      attributes: Attribute[199,214] name="d" value="M0.1 0 h1 1" name[199,200] value[202,213]
    childNodes[10]: Text[216,218] value="\n\t"
    childNodes[11]: Element[218,261] name="path" selfClosing name[219,223] content[261,261] startTag[218,261]
      attributes: Attribute[224,259] name="d" value="M0 0 c1 1 2 2 3.5 3 h1 1 z h2 2" name[224,225] value[227,258]
    childNodes[12]: Text[261,263] value="\n\t"
    childNodes[13]: Element[263,294] name="path" selfClosing name[264,268] content[294,294] startTag[263,294]
      attributes: Attribute[269,292] name="d" value="M0 0 h600000 600000" name[269,270] value[272,291]
    childNodes[14]: Text[294,296] value="\n\t"
    childNodes[15]: Element[296,331] name="path" selfClosing name[297,301] content[331,331] startTag[296,331]
      attributes: Attribute[302,329] name="d" value="M0 0 a1 1 0 01 2 0 h1 1" name[302,303] value[305,328]
    childNodes[16]: Text[331,332] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M10 50 L20 50 L30 50 L40 50"/>
	<path d="M10 50 V60 V70 m5 0 v-2.5 -2.5"/>
	<path d="M10 50 h30 -30 v1.5 1.5"/>
	<path d="M10 50 h0.1 0.2"/>
	<path d="M0.1 0 h1 1"/>
	<path d="M0 0 c1 1 2 2 3.5 3 h1 1 z h2 2"/>
	<path d="M0 0 h600000 600000"/>
	<path d="M0 0 a1 1 0 01 2 0 h1 1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50"/><path d="M15 70"/><path d="M10 50h30-30v3"/><path d="M10 50h.1.2"/><path d="M.1 0h1 1"/><path d="M0 0c1 1 2 2 3.5 3h2zh4"/><path d="M0 0h600000 600000"/><path d="M0 0a1 1 0 012 0h2"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M10 50 L20 50 L30 50 L40 50"/>
	<path d="M10 50 V60 V70 m5 0 v-2.5 -2.5"/>
	<path d="M10 50 h30 -30 v1.5 1.5"/>
	<path d="M10 50 h0.1 0.2"/>
	<path d="M0.1 0 h1 1"/>
	<path d="M0 0 c1 1 2 2 3.5 3 h1 1 z h2 2"/>
	<path d="M0 0 h600000 600000"/>
	<path d="M0 0 a1 1 0 01 2 0 h1 1"/>
</svg>

```
