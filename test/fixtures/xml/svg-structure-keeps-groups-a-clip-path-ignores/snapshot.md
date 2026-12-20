## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[52,54|56,57|55,56|57,58]" open[42,59|43,51] attr[62,71|73,86|72,73|86,87]" open[59,88|60,61] attr[94,99|101,103|100,101|103,104]" attr[105,111|113,115|112,113|115,116]" open[88,118|89,93|116,117]/ close[118,122|120,121] open[122,125|123,124] attr[131,136|138,140|137,138|140,141]" attr[142,148|150,152|149,150|152,153]" open[125,155|126,130|153,154]/ close[155,159|157,158] open[159,162|160,161] attr[168,173|175,177|174,175|177,178]" attr[179,185|187,189|186,187|189,190]" open[162,192|163,167|190,191]/ close[192,196|194,195] attr[199,203|205,208|204,205|208,209]" open[196,210|197,198] attr[216,221|223,224|222,223|224,225]" attr[226,232|234,235|233,234|235,236]" open[210,238|211,215|236,237]/ close[238,242|240,241] close[242,253|244,252] text[253,255] attr[261,266|268,271|267,268|271,272]" attr[273,279|281,284|280,281|284,285]" attr[286,295|297,304|296,297|304,305]" open[255,307|256,260|305,306]/ text[307,308] close[308,314|310,313] text[314,315] end=315
```

## parses: tree

```
Document[0,315]
  childNodes: Element[0,314] name="svg" name[1,4] content[40,308] startTag[0,40] endTag[308,314]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,253] name="clipPath" name[43,51] content[59,242] startTag[42,59] endTag[242,253]
      attributes: Attribute[52,58] name="id" value="c" name[52,54] value[56,57]
      childNodes[0]: Element[59,122] name="g" name[60,61] content[88,118] startTag[59,88] endTag[118,122]
        attributes: Attribute[62,87] name="transform" value="translate(10)" name[62,71] value[73,86]
        childNodes: Element[88,118] name="rect" selfClosing name[89,93] content[118,118] startTag[88,118]
          attributes[0]: Attribute[94,104] name="width" value="50" name[94,99] value[101,103]
          attributes[1]: Attribute[105,116] name="height" value="50" name[105,111] value[113,115]
      childNodes[1]: Element[122,159] name="a" name[123,124] content[125,155] startTag[122,125] endTag[155,159]
        childNodes: Element[125,155] name="rect" selfClosing name[126,130] content[155,155] startTag[125,155]
          attributes[0]: Attribute[131,141] name="width" value="50" name[131,136] value[138,140]
          attributes[1]: Attribute[142,153] name="height" value="50" name[142,148] value[150,152]
      childNodes[2]: Element[159,196] name="g" name[160,161] content[162,192] startTag[159,162] endTag[192,196]
        childNodes: Element[162,192] name="rect" selfClosing name[163,167] content[192,192] startTag[162,192]
          attributes[0]: Attribute[168,178] name="width" value="50" name[168,173] value[175,177]
          attributes[1]: Attribute[179,190] name="height" value="50" name[179,185] value[187,189]
      childNodes[3]: Element[196,242] name="g" name[197,198] content[210,238] startTag[196,210] endTag[238,242]
        attributes: Attribute[199,209] name="fill" value="red" name[199,203] value[205,208]
        childNodes: Element[210,238] name="rect" selfClosing name[211,215] content[238,238] startTag[210,238]
          attributes[0]: Attribute[216,225] name="width" value="5" name[216,221] value[223,224]
          attributes[1]: Attribute[226,236] name="height" value="5" name[226,232] value[234,235]
    childNodes[2]: Text[253,255] value="\n\t"
    childNodes[3]: Element[255,307] name="rect" selfClosing name[256,260] content[307,307] startTag[255,307]
      attributes[0]: Attribute[261,272] name="width" value="100" name[261,266] value[268,271]
      attributes[1]: Attribute[273,285] name="height" value="100" name[273,279] value[281,284]
      attributes[2]: Attribute[286,305] name="clip-path" value="url(#c)" name[286,295] value[297,304]
    childNodes[4]: Text[307,308] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<clipPath id="c"><g transform="translate(10)"><rect width="50" height="50"/></g><a><rect width="50" height="50"/></a><g><rect width="50" height="50"/></g><g fill="red"><rect width="5" height="5"/></g></clipPath>
	<rect width="100" height="100" clip-path="url(#c)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><clipPath id="c"><g transform="translate(10)"><rect width="50" height="50"/></g><a><rect width="50" height="50"/></a><g><rect width="50" height="50"/></g><g fill="red"><rect width="5" height="5"/></g></clipPath><rect width="100" height="100" clip-path="url(#c)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<clipPath id="c"><g transform="translate(10)"><rect width="50" height="50"/></g><a><rect width="50" height="50"/></a><g><rect width="50" height="50"/></g><g fill="red"><rect width="5" height="5"/></g></clipPath>
	<rect width="100" height="100" clip-path="url(#c)"/>
</svg>

```
