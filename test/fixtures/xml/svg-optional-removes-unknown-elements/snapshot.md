## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,50|52,75|51,52|75,76]" open[0,77|1,4] text[77,79] open[79,85|80,84] text[85,89] close[89,96|91,95] text[96,98] open[98,109|99,108] text[109,113] close[113,125|115,124] text[125,127] open[127,136|128,135] attr[142,147|149,150|148,149|150,151]" attr[152,158|160,161|159,160|161,162]" open[136,164|137,141|162,163]/ close[164,174|166,173] text[174,176] open[176,179|177,178] open[179,188|180,186|186,187]/ attr[194,199|201,202|200,201|202,203]" attr[204,210|212,213|211,212|213,214]" open[188,216|189,193|214,215]/ close[216,220|218,219] text[220,222] open[222,230|223,229] open[230,240|231,238|238,239]/ attr[246,251|253,254|252,253|254,255]" attr[256,262|264,265|263,264|265,266]" open[240,268|241,245|266,267]/ close[268,277|270,276] text[277,279] attr[294,299|301,302|300,301|302,303]" attr[304,310|312,313|311,312|313,314]" open[279,315|280,293] attr[320,325|327,355|326,327|355,356]" open[315,357|316,319] text[357,361] close[361,367|363,366] close[367,383|369,382] text[383,385] open[385,391|386,390] open[391,399|392,397|397,398]/ close[399,406|401,405] text[406,408] open[408,423|409,421|421,422]/ text[423,424] close[424,430|426,429] text[430,431] end=431
```

## parses: tree

```
Document[0,431]
  childNodes: Element[0,430] name="svg" name[1,4] content[77,424] startTag[0,77] endTag[424,430]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,76] name="xmlns:test" value="http://example.com/test" name[40,50] value[52,75]
    childNodes[0]: Text[77,79] value="\n\t"
    childNodes[1]: Element[79,96] name="test" name[80,84] content[85,89] startTag[79,85] endTag[89,96]
      childNodes: Text[85,89] value="text"
    childNodes[2]: Text[96,98] value="\n\t"
    childNodes[3]: Element[98,125] name="test:test" name[99,108] content[109,113] startTag[98,109] endTag[113,125]
      childNodes: Text[109,113] value="text"
    childNodes[4]: Text[125,127] value="\n\t"
    childNodes[5]: Element[127,174] name="unknown" name[128,135] content[136,164] startTag[127,136] endTag[164,174]
      childNodes: Element[136,164] name="rect" selfClosing name[137,141] content[164,164] startTag[136,164]
        attributes[0]: Attribute[142,151] name="width" value="1" name[142,147] value[149,150]
        attributes[1]: Attribute[152,162] name="height" value="1" name[152,158] value[160,161]
    childNodes[6]: Text[174,176] value="\n\t"
    childNodes[7]: Element[176,220] name="g" name[177,178] content[179,216] startTag[176,179] endTag[216,220]
      childNodes[0]: Element[179,188] name="widget" selfClosing name[180,186] content[188,188] startTag[179,188]
      childNodes[1]: Element[188,216] name="rect" selfClosing name[189,193] content[216,216] startTag[188,216]
        attributes[0]: Attribute[194,203] name="width" value="1" name[194,199] value[201,202]
        attributes[1]: Attribute[204,214] name="height" value="1" name[204,210] value[212,213]
    childNodes[8]: Text[220,222] value="\n\t"
    childNodes[9]: Element[222,277] name="switch" name[223,229] content[230,268] startTag[222,230] endTag[268,277]
      childNodes[0]: Element[230,240] name="unknown" selfClosing name[231,238] content[240,240] startTag[230,240]
      childNodes[1]: Element[240,268] name="rect" selfClosing name[241,245] content[268,268] startTag[240,268]
        attributes[0]: Attribute[246,255] name="width" value="1" name[246,251] value[253,254]
        attributes[1]: Attribute[256,266] name="height" value="1" name[256,262] value[264,265]
    childNodes[10]: Text[277,279] value="\n\t"
    childNodes[11]: Element[279,383] name="foreignObject" name[280,293] content[315,367] startTag[279,315] endTag[367,383]
      attributes[0]: Attribute[294,303] name="width" value="1" name[294,299] value[301,302]
      attributes[1]: Attribute[304,314] name="height" value="1" name[304,310] value[312,313]
      childNodes: Element[315,367] name="div" name[316,319] content[357,361] startTag[315,357] endTag[361,367]
        attributes: Attribute[320,356] name="xmlns" value="http://www.w3.org/1999/xhtml" name[320,325] value[327,355]
        childNodes: Text[357,361] value="kept"
    childNodes[12]: Text[383,385] value="\n\t"
    childNodes[13]: Element[385,406] name="font" name[386,390] content[391,399] startTag[385,391] endTag[399,406]
      childNodes: Element[391,399] name="glyph" selfClosing name[392,397] content[399,399] startTag[391,399]
    childNodes[14]: Text[406,408] value="\n\t"
    childNodes[15]: Element[408,423] name="feDropShadow" selfClosing name[409,421] content[423,423] startTag[408,423]
    childNodes[16]: Text[423,424] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test">
	<test>text</test>
	<test:test>text</test:test>
	<unknown><rect width="1" height="1"/></unknown>
	<g><widget/><rect width="1" height="1"/></g>
	<switch><unknown/><rect width="1" height="1"/></switch>
	<foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml">kept</div></foreignObject>
	<font><glyph/></font>
	<feDropShadow/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeUnknownSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test"><test:test>text</test:test><g><rect width="1" height="1"/></g><switch><unknown/><rect width="1" height="1"/></switch><foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml">kept</div></foreignObject><font><glyph/></font><feDropShadow/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test"><test>text</test><test:test>text</test:test><unknown><rect width="1" height="1"/></unknown><g><widget/><rect width="1" height="1"/></g><switch><unknown/><rect width="1" height="1"/></switch><foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml">kept</div></foreignObject><font><glyph/></font><feDropShadow/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:test="http://example.com/test">
	<test>text</test>
	<test:test>text</test:test>
	<unknown><rect width="1" height="1"/></unknown>
	<g><widget/><rect width="1" height="1"/></g>
	<switch><unknown/><rect width="1" height="1"/></switch>
	<foreignObject width="1" height="1"><div xmlns="http://www.w3.org/1999/xhtml">kept</div></foreignObject>
	<font><glyph/></font>
	<feDropShadow/>
</svg>

```
