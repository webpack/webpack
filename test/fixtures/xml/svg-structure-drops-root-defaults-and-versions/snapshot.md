## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,52|48,49|52,53]" attr[54,55|57,58|56,57|58,59]" attr[60,61|63,64|62,63|64,65]" attr[66,85|87,100|86,87|100,101]" attr[102,109|111,112|110,111|112,113]" open[0,114|1,4] text[114,116] attr[121,128|130,133|129,130|133,134]" attr[135,136|138,139|137,138|139,140]" attr[141,146|148,150|147,148|150,151]" attr[152,158|160,162|159,160|162,163]" open[116,164|117,120] attr[170,172|174,175|173,174|175,176]" attr[177,178|180,181|179,180|181,182]" attr[183,184|186,187|185,186|187,188]" attr[189,194|196,197|195,196|197,198]" attr[199,205|207,208|206,207|208,209]" attr[210,217|219,220|218,219|220,221]" attr[222,229|231,237|230,231|237,238]" open[164,240|165,169|238,239]/ close[240,246|242,245] text[246,248] attr[251,253|255,256|254,255|256,257]" attr[258,262|264,267|263,264|267,268]" open[248,269|249,250] attr[275,279|281,284|280,281|284,285]" attr[286,291|293,294|292,293|294,295]" attr[296,302|304,305|303,304|305,306]" open[269,308|270,274|306,307]/ close[308,312|310,311] text[312,314] attr[319,323|325,327|324,325|327,328]" open[314,330|315,318|328,329]/ text[330,331] close[331,337|333,336] text[337,338] end=338
```

## parses: tree

```
Document[0,338]
  childNodes: Element[0,337] name="svg" name[1,4] content[114,331] startTag[0,114] endTag[331,337]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="version" value="1.1" name[40,47] value[49,52]
    attributes[2]: Attribute[54,59] name="x" value="0" name[54,55] value[57,58]
    attributes[3]: Attribute[60,65] name="y" value="0" name[60,61] value[63,64]
    attributes[4]: Attribute[66,101] name="preserveAspectRatio" value="xMidYMid meet" name[66,85] value[87,100]
    attributes[5]: Attribute[102,113] name="opacity" value="1" name[102,109] value[111,112]
    childNodes[0]: Text[114,116] value="\n\t"
    childNodes[1]: Element[116,246] name="svg" name[117,120] content[164,240] startTag[116,164] endTag[240,246]
      attributes[0]: Attribute[121,134] name="version" value="1.2" name[121,128] value[130,133]
      attributes[1]: Attribute[135,140] name="x" value="0" name[135,136] value[138,139]
      attributes[2]: Attribute[141,151] name="width" value="10" name[141,146] value[148,150]
      attributes[3]: Attribute[152,163] name="height" value="10" name[152,158] value[160,162]
      childNodes: Element[164,240] name="rect" selfClosing name[165,169] content[240,240] startTag[164,240]
        attributes[0]: Attribute[170,176] name="id" value="r" name[170,172] value[174,175]
        attributes[1]: Attribute[177,182] name="x" value="0" name[177,178] value[180,181]
        attributes[2]: Attribute[183,188] name="y" value="0" name[183,184] value[186,187]
        attributes[3]: Attribute[189,198] name="width" value="1" name[189,194] value[196,197]
        attributes[4]: Attribute[199,209] name="height" value="1" name[199,205] value[207,208]
        attributes[5]: Attribute[210,221] name="opacity" value="1" name[210,217] value[219,220]
        attributes[6]: Attribute[222,238] name="display" value="inline" name[222,229] value[231,237]
    childNodes[2]: Text[246,248] value="\n\t"
    childNodes[3]: Element[248,312] name="g" name[249,250] content[269,308] startTag[248,269] endTag[308,312]
      attributes[0]: Attribute[251,257] name="id" value="g" name[251,253] value[255,256]
      attributes[1]: Attribute[258,268] name="fill" value="red" name[258,262] value[264,267]
      childNodes: Element[269,308] name="rect" selfClosing name[270,274] content[308,308] startTag[269,308]
        attributes[0]: Attribute[275,285] name="fill" value="red" name[275,279] value[281,284]
        attributes[1]: Attribute[286,295] name="width" value="1" name[286,291] value[293,294]
        attributes[2]: Attribute[296,306] name="height" value="1" name[296,302] value[304,305]
    childNodes[4]: Text[312,314] value="\n\t"
    childNodes[5]: Element[314,330] name="use" selfClosing name[315,318] content[330,330] startTag[314,330]
      attributes: Attribute[319,328] name="href" value="#r" name[319,323] value[325,327]
    childNodes[6]: Text[330,331] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" version="1.1" x="0" y="0"
  preserveAspectRatio="xMidYMid meet" opacity="1"
>
	<svg version="1.2" x="0" width="10" height="10"><rect id="r" x="0" y="0" width="1" height="1" opacity="1" display="inline"/></svg>
	<g id="g" fill="red"><rect fill="red" width="1" height="1"/></g>
	<use href="#r"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"collapseWhitespace":true,"shortenSvgColors":true,"removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><svg height="10" width="10"><rect height="1" width="1" id="r"/></svg><g id="g" fill="red"><rect height="1" width="1"/></g><use href="#r"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" x="0" y="0" preserveAspectRatio="xMidYMid meet" opacity="1">
	<svg version="1.2" x="0" width="10" height="10"><rect id="r" x="0" y="0" width="1" height="1" opacity="1" display="inline"/></svg>
	<g id="g" fill="red"><rect fill="red" width="1" height="1"/></g>
	<use href="#r"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" x="0" y="0" preserveAspectRatio="xMidYMid meet" opacity="1">
	<svg version="1.2" x="0" width="10" height="10"><rect id="r" x="0" y="0" width="1" height="1" opacity="1" display="inline"/></svg>
	<g id="g" fill="red"><rect fill="red" width="1" height="1"/></g>
	<use href="#r"/>
</svg>

```
