## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,109|50,51|109,110]" open[42,112|43,47|110,111]/ text[112,114] attr[120,121|123,174|122,123|174,175]" open[114,177|115,119|175,176]/ text[177,179] attr[185,186|188,238|187,188|238,239]" open[179,241|180,184|239,240]/ text[241,243] attr[249,250|252,277|251,252|277,278]" open[243,280|244,248|278,279]/ text[280,282] attr[288,289|291,308|290,291|308,309]" open[282,311|283,287|309,310]/ text[311,313] attr[319,320|322,342|321,322|342,343]" open[313,345|314,318|343,344]/ text[345,347] attr[353,354|356,377|355,356|377,378]" open[347,380|348,352|378,379]/ text[380,382] attr[388,389|391,415|390,391|415,416]" open[382,418|383,387|416,417]/ text[418,420] attr[426,427|429,476|428,429|476,477]" open[420,479|421,425|477,478]/ text[479,480] close[480,486|482,485] text[486,487] end=487
```

## parses: tree

```
Document[0,487]
  childNodes: Element[0,486] name="svg" name[1,4] content[40,480] startTag[0,40] endTag[480,486]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,112] name="path" selfClosing name[43,47] content[112,112] startTag[42,112]
      attributes: Attribute[48,110] name="d" value="m1.2345 2.3456l1.0001 1.0001 1.0001 1.0001h3.0004v-2.0002z" name[48,49] value[51,109]
    childNodes[2]: Text[112,114] value="\n\t"
    childNodes[3]: Element[114,177] name="path" selfClosing name[115,119] content[177,177] startTag[114,177]
      attributes: Attribute[120,175] name="d" value="M4 2v2H2V2zm1 12v-2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v2" name[120,121] value[123,174]
    childNodes[4]: Text[177,179] value="\n\t"
    childNodes[5]: Element[179,241] name="path" selfClosing name[180,184] content[241,241] startTag[179,241]
      attributes: Attribute[185,239] name="d" value="M0 0C1.11111 1 2 1 3 0s1.2222 -1 3.33333 0s1 1 2 2" name[185,186] value[188,238]
    childNodes[6]: Text[241,243] value="\n\t"
    childNodes[7]: Element[243,280] name="path" selfClosing name[244,248] content[280,280] startTag[243,280]
      attributes: Attribute[249,278] name="d" value="M0 0C0 0 1 0 2 0S5 -1 6 0" name[249,250] value[252,277]
    childNodes[8]: Text[280,282] value="\n\t"
    childNodes[9]: Element[282,311] name="path" selfClosing name[283,287] content[311,311] startTag[282,311]
      attributes: Attribute[288,309] name="d" value="M0 0L1 1S5 -1 6 0" name[288,289] value[291,308]
    childNodes[10]: Text[311,313] value="\n\t"
    childNodes[11]: Element[313,345] name="path" selfClosing name[314,318] content[345,345] startTag[313,345]
      attributes: Attribute[319,343] name="d" value="m1 1q1 1 2 0t2 0t2 0" name[319,320] value[322,342]
    childNodes[12]: Text[345,347] value="\n\t"
    childNodes[13]: Element[347,380] name="path" selfClosing name[348,352] content[380,380] startTag[347,380]
      attributes: Attribute[353,378] name="d" value="M0 0Q10 10 20 0ZT40 0" name[353,354] value[356,377]
    childNodes[14]: Text[380,382] value="\n\t"
    childNodes[15]: Element[382,418] name="path" selfClosing name[383,387] content[418,418] startTag[382,418]
      attributes: Attribute[388,416] name="d" value="M10 10 h 80 v 80 h -80 z" name[388,389] value[391,415]
    childNodes[16]: Text[418,420] value="\n\t"
    childNodes[17]: Element[420,479] name="path" selfClosing name[421,425] content[479,479] startTag[420,479]
      attributes: Attribute[426,477] name="d" value="M491.5 32L172.5 32C152.7 32 135.2 44.1 128 62.1" name[426,427] value[429,476]
    childNodes[18]: Text[479,480] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="m1.2345 2.3456l1.0001 1.0001 1.0001 1.0001h3.0004v-2.0002z"/>
	<path d="M4 2v2H2V2zm1 12v-2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v2"/>
	<path d="M0 0C1.11111 1 2 1 3 0s1.2222 -1 3.33333 0s1 1 2 2"/>
	<path d="M0 0C0 0 1 0 2 0S5 -1 6 0"/>
	<path d="M0 0L1 1S5 -1 6 0"/>
	<path d="m1 1q1 1 2 0t2 0t2 0"/>
	<path d="M0 0Q10 10 20 0ZT40 0"/>
	<path d="M10 10 h 80 v 80 h -80 z"/>
	<path d="M491.5 32L172.5 32C152.7 32 135.2 44.1 128 62.1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":3}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m1.235 2.346 1 1 1 1h3v-2"/><path d="m4 2v2H2V2m3 12v-2a1 1 0 00-1-1H2a1 1 0 00-1 1v2"/><path d="M0 0c1.111 1 2 1 3 0s1.222-1 3.333 0 1 1 2 2"/><path d="M0 0h2c1 0 3-1 4 0"/><path d="M0 0l1 1s4-2 5-1"/><path d="m1 1q1 1 2 0t2 0 2 0"/><path d="M0 0q10 10 20 0zh40"/><path d="m10 10h80v80H10"/><path d="M491.5 32h-319c-19.8 0-37.3 12.1-44.5 30.1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="m1.2345 2.3456l1.0001 1.0001 1.0001 1.0001h3.0004v-2.0002z"/>
	<path d="M4 2v2H2V2zm1 12v-2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v2"/>
	<path d="M0 0C1.11111 1 2 1 3 0s1.2222 -1 3.33333 0s1 1 2 2"/>
	<path d="M0 0C0 0 1 0 2 0S5 -1 6 0"/>
	<path d="M0 0L1 1S5 -1 6 0"/>
	<path d="m1 1q1 1 2 0t2 0t2 0"/>
	<path d="M0 0Q10 10 20 0ZT40 0"/>
	<path d="M10 10 h 80 v 80 h -80 z"/>
	<path d="M491.5 32L172.5 32C152.7 32 135.2 44.1 128 62.1"/>
</svg>

```
