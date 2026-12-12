## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,45|43,44] open[45,48|46,47] attr[54,59|61,63|60,61|63,64]" attr[65,71|73,75|72,73|75,76]" open[48,78|49,53|76,77]/ close[78,82|80,81] close[82,86|84,85] text[86,88] open[88,94|89,93] open[94,97|95,96] open[97,100|98,99] text[100,101] close[101,105|103,104] close[105,109|107,108] text[109,110] close[110,117|112,116] text[117,119] open[119,127|120,126] open[127,130|128,129] open[130,134|131,132|132,133]/ open[134,140|135,139] text[140,141] close[141,148|143,147] close[148,152|150,151] close[152,161|154,160] text[161,163] open[163,171|164,170] open[171,174|172,173] open[174,177|175,176] open[177,181|178,179|179,180]/ attr[187,192|194,195|193,194|195,196]" attr[197,203|205,206|204,205|206,207]" open[181,209|182,186|207,208]/ close[209,213|211,212] close[213,217|215,216] close[217,226|219,225] text[226,228] open[228,231|229,230] attr[234,238|240,243|239,240|243,244]" open[231,245|232,233] attr[251,256|258,259|257,258|259,260]" attr[261,267|269,270|268,269|270,271]" open[245,273|246,250|271,272]/ close[273,277|275,276] close[277,281|279,280] text[281,282] close[282,288|284,287] text[288,289] end=289
```

## parses: tree

```
Document[0,289]
  childNodes: Element[0,288] name="svg" name[1,4] content[40,282] startTag[0,40] endTag[282,288]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,86] name="a" name[43,44] content[45,82] startTag[42,45] endTag[82,86]
      childNodes: Element[45,82] name="a" name[46,47] content[48,78] startTag[45,48] endTag[78,82]
        childNodes: Element[48,78] name="rect" selfClosing name[49,53] content[78,78] startTag[48,78]
          attributes[0]: Attribute[54,64] name="width" value="50" name[54,59] value[61,63]
          attributes[1]: Attribute[65,76] name="height" value="50" name[65,71] value[73,75]
    childNodes[2]: Text[86,88] value="\n\t"
    childNodes[3]: Element[88,117] name="text" name[89,93] content[94,110] startTag[88,94] endTag[110,117]
      childNodes[0]: Element[94,109] name="a" name[95,96] content[97,105] startTag[94,97] endTag[105,109]
        childNodes: Element[97,105] name="a" name[98,99] content[100,101] startTag[97,100] endTag[101,105]
          childNodes: Text[100,101] value="X"
      childNodes[1]: Text[109,110] value="Y"
    childNodes[4]: Text[117,119] value="\n\t"
    childNodes[5]: Element[119,161] name="switch" name[120,126] content[127,152] startTag[119,127] endTag[152,161]
      childNodes: Element[127,152] name="a" name[128,129] content[130,148] startTag[127,130] endTag[148,152]
        childNodes[0]: Element[130,134] name="g" selfClosing name[131,132] content[134,134] startTag[130,134]
        childNodes[1]: Element[134,148] name="text" name[135,139] content[140,141] startTag[134,140] endTag[141,148]
          childNodes: Text[140,141] value="A"
    childNodes[6]: Text[161,163] value="\n\t"
    childNodes[7]: Element[163,226] name="switch" name[164,170] content[171,217] startTag[163,171] endTag[217,226]
      childNodes: Element[171,217] name="g" name[172,173] content[174,213] startTag[171,174] endTag[213,217]
        childNodes: Element[174,213] name="a" name[175,176] content[177,209] startTag[174,177] endTag[209,213]
          childNodes[0]: Element[177,181] name="g" selfClosing name[178,179] content[181,181] startTag[177,181]
          childNodes[1]: Element[181,209] name="rect" selfClosing name[182,186] content[209,209] startTag[181,209]
            attributes[0]: Attribute[187,196] name="width" value="1" name[187,192] value[194,195]
            attributes[1]: Attribute[197,207] name="height" value="1" name[197,203] value[205,206]
    childNodes[8]: Text[226,228] value="\n\t"
    childNodes[9]: Element[228,281] name="a" name[229,230] content[231,277] startTag[228,231] endTag[277,281]
      childNodes: Element[231,277] name="g" name[232,233] content[245,273] startTag[231,245] endTag[273,277]
        attributes: Attribute[234,244] name="fill" value="red" name[234,238] value[240,243]
        childNodes: Element[245,273] name="rect" selfClosing name[246,250] content[273,273] startTag[245,273]
          attributes[0]: Attribute[251,260] name="width" value="1" name[251,256] value[258,259]
          attributes[1]: Attribute[261,271] name="height" value="1" name[261,267] value[269,270]
    childNodes[10]: Text[281,282] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<a><a><rect width="50" height="50"/></a></a>
	<text><a><a>X</a></a>Y</text>
	<switch><a><g/><text>A</text></a></switch>
	<switch><g><a><g/><rect width="1" height="1"/></a></g></switch>
	<a><g fill="red"><rect width="1" height="1"/></g></a>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><a><a><rect width="50" height="50"/></a></a><text><a><a>X</a></a>Y</text><switch><a><g/><text>A</text></a></switch><switch><g><a><g/><rect width="1" height="1"/></a></g></switch><rect width="1" height="1" fill="red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<a><a><rect width="50" height="50"/></a></a>
	<text><a><a>X</a></a>Y</text>
	<switch><a><g/><text>A</text></a></switch>
	<switch><g><a><g/><rect width="1" height="1"/></a></g></switch>
	<a><g fill="red"><rect width="1" height="1"/></g></a>
</svg>

```
