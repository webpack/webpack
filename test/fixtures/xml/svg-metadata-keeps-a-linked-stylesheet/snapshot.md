## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,77|48,49|77,78]" open[0,79|1,4] text[79,81] open[81,91|82,90] attr[99,102|104,108|103,104|108,109]" attr[110,114|116,122|115,116|122,123]" open[91,125|92,98|123,124]/ text[125,129] close[129,140|131,139] text[140,142] open[142,152|143,151] attr[160,163|165,182|164,165|182,183]" attr[184,188|190,195|189,190|195,196]" open[152,198|153,159|196,197]/ close[198,209|200,208] text[209,211] open[211,221|212,220] attr[229,233|235,236|234,235|236,237]" open[221,239|222,228|237,238]/ open[239,248|240,246|246,247]/ close[248,259|250,258] text[259,260] close[260,266|262,265] text[266,267] end=267
```

## parses: tree

```
Document[0,267]
  childNodes: Element[0,266] name="svg" name[1,4] content[79,260] startTag[0,79] endTag[260,266]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:h" value="http://www.w3.org/1999/xhtml" name[40,47] value[49,77]
    childNodes[0]: Text[79,81] value="\n\t"
    childNodes[1]: Element[81,140] name="metadata" name[82,90] content[91,129] startTag[81,91] endTag[129,140]
      childNodes[0]: Element[91,125] name="h:link" selfClosing name[92,98] content[125,125] startTag[91,125]
        attributes[0]: Attribute[99,109] name="rel" value="help" name[99,102] value[104,108]
        attributes[1]: Attribute[110,123] name="href" value="a.html" name[110,114] value[116,122]
      childNodes[1]: Text[125,129] value="text"
    childNodes[2]: Text[140,142] value="\n\t"
    childNodes[3]: Element[142,209] name="metadata" name[143,151] content[152,198] startTag[142,152] endTag[198,209]
      childNodes: Element[152,198] name="h:link" selfClosing name[153,159] content[198,198] startTag[152,198]
        attributes[0]: Attribute[160,183] name="rel" value="author stylesheet" name[160,163] value[165,182]
        attributes[1]: Attribute[184,196] name="href" value="a.css" name[184,188] value[190,195]
    childNodes[4]: Text[209,211] value="\n\t"
    childNodes[5]: Element[211,259] name="metadata" name[212,220] content[221,248] startTag[211,221] endTag[248,259]
      childNodes[0]: Element[221,239] name="h:meta" selfClosing name[222,228] content[239,239] startTag[221,239]
        attributes: Attribute[229,237] name="name" value="a" name[229,233] value[235,236]
      childNodes[1]: Element[239,248] name="h:link" selfClosing name[240,246] content[248,248] startTag[239,248]
    childNodes[6]: Text[259,260] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<metadata><h:link rel="help" href="a.html"/>text</metadata>
	<metadata><h:link rel="author stylesheet" href="a.css"/></metadata>
	<metadata><h:meta name="a"/><h:link/></metadata>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	
	<metadata><h:link rel="author stylesheet" href="a.css"/></metadata>
	
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:h="http://www.w3.org/1999/xhtml">
	<metadata><h:link rel="help" href="a.html"/>text</metadata>
	<metadata><h:link rel="author stylesheet" href="a.css"/></metadata>
	<metadata><h:meta name="a"/><h:link/></metadata>
</svg>

```
