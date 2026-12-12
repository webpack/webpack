## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,62] attr[68,76|78,83|77,78|83,84]" attr[85,89|91,96|90,91|96,97]" open[62,98|63,67] text[98,102] close[102,109|104,108] text[109,111] attr[117,125|127,132|126,127|132,133]" open[111,134|112,116] text[134,139] close[139,146|141,145] text[146,148] attr[154,158|160,162|159,160|162,163]" open[148,164|149,153] text[164,173] close[173,180|175,179] text[180,182] attr[185,192|194,214|193,194|214,215]" attr[216,222|224,228|223,224|228,229]" open[182,230|183,184] open[230,236|231,235] text[236,248] close[248,255|250,254] close[255,259|257,258] text[259,260] close[260,266|262,265] text[266,267] end=267
```

## parses: tree

```
Document[0,267]
  childNodes: Element[0,266] name="svg" name[1,4] content[60,260] startTag[0,60] endTag[260,266]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 10 10" name[40,47] value[49,58]
    childNodes[0]: Text[60,62] value="\n\t"
    childNodes[1]: Element[62,109] name="text" name[63,67] content[98,102] startTag[62,98] endTag[102,109]
      attributes[0]: Attribute[68,84] name="xml:lang" value="en-CA" name[68,76] value[78,83]
      attributes[1]: Attribute[85,97] name="lang" value="en-US" name[85,89] value[91,96]
      childNodes: Text[98,102] value="both"
    childNodes[2]: Text[109,111] value="\n\t"
    childNodes[3]: Element[111,146] name="text" name[112,116] content[134,139] startTag[111,134] endTag[139,146]
      attributes: Attribute[117,133] name="xml:lang" value="en-US" name[117,125] value[127,132]
      childNodes: Text[134,139] value="alone"
    childNodes[4]: Text[146,148] value="\n\t"
    childNodes[5]: Element[148,180] name="text" name[149,153] content[164,173] startTag[148,164] endTag[173,180]
      attributes: Attribute[154,163] name="lang" value="fr" name[154,158] value[160,162]
      childNodes: Text[164,173] value="lang only"
    childNodes[6]: Text[180,182] value="\n\t"
    childNodes[7]: Element[182,259] name="g" name[183,184] content[230,255] startTag[182,230] endTag[255,259]
      attributes[0]: Attribute[185,215] name="xmlns:x" value="http://example.com/x" name[185,192] value[194,214]
      attributes[1]: Attribute[216,229] name="x:lang" value="kept" name[216,222] value[224,228]
      childNodes: Element[230,255] name="text" name[231,235] content[236,248] startTag[230,236] endTag[248,255]
        childNodes: Text[236,248] value="other prefix"
    childNodes[8]: Text[259,260] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<text xml:lang="en-CA" lang="en-US">both</text>
	<text xml:lang="en-US">alone</text>
	<text lang="fr">lang only</text>
	<g xmlns:x="http://example.com/x" x:lang="kept"><text>other prefix</text></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeDeprecatedSvgAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><text lang="en-CA">both</text><text lang="en-US">alone</text><text lang="fr">lang only</text><g xmlns:x="http://example.com/x" x:lang="kept"><text>other prefix</text></g></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeDeprecatedSvgAttributes":"unsafe"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><text lang="en-US">both</text><text>alone</text><text lang="fr">lang only</text><g xmlns:x="http://example.com/x" x:lang="kept"><text>other prefix</text></g></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeDeprecatedSvgAttributes":false}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><text xml:lang="en-CA" lang="en-US">both</text><text xml:lang="en-US">alone</text><text lang="fr">lang only</text><g xmlns:x="http://example.com/x" x:lang="kept"><text>other prefix</text></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
	<text xml:lang="en-CA" lang="en-US">both</text>
	<text xml:lang="en-US">alone</text>
	<text lang="fr">lang only</text>
	<g xmlns:x="http://example.com/x" x:lang="kept"><text>other prefix</text></g>
</svg>

```
