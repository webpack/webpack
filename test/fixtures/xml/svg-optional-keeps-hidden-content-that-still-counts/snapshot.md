## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[50,52|54,55|53,54|55,56]" attr[57,68|70,84|69,70|84,85]" attr[86,87|89,90|88,89|90,91]" attr[92,93|95,96|94,95|96,97]" attr[98,103|105,108|104,105|108,109]" attr[110,116|118,121|117,118|121,122]" open[42,123|43,49] attr[132,143|145,148|144,145|148,149]" open[123,151|124,131|149,150]/ close[151,160|153,159] text[160,162] attr[168,169|171,173|170,171|173,174]" attr[175,176|178,180|177,178|180,181]" open[162,182|163,167] attr[185,192|194,195|193,194|195,196]" open[182,197|183,184] text[197,199] close[199,203|201,202] open[203,210|204,209] attr[213,223|225,231|224,225|231,232]" open[210,233|211,212] text[233,235] close[235,239|237,238] close[239,247|241,246] text[247,248] close[248,255|250,254] text[255,257] attr[263,264|266,272|265,266|272,273]" attr[274,280|282,289|281,282|289,290]" open[257,292|258,262|290,291]/ text[292,294] attr[304,310|312,317|311,312|317,318]" attr[319,325|327,334|326,327|334,335]" open[294,337|295,303|335,336]/ text[337,339] attr[345,350|352,354|351,352|354,355]" attr[356,362|364,366|363,364|366,367]" attr[368,378|380,386|379,380|386,387]" attr[388,394|396,403|395,396|403,404]" open[339,406|340,344|404,405]/ text[406,408] open[408,416|409,415] open[416,419|417,418] attr[427,428|430,432|429,430|432,433]" attr[434,444|446,452|445,446|452,453]" open[419,455|420,426|453,454]/ open[455,461|456,460] text[461,462] close[462,469|464,468] close[469,473|471,472] close[473,482|475,481] text[482,484] attr[494,500|502,507|501,502|507,508]" attr[509,519|521,525|520,521|525,526]" open[484,528|485,493|526,527]/ text[528,530] attr[536,537|539,545|538,539|545,546]" attr[547,559|561,565|560,561|565,566]" open[530,568|531,535|566,567]/ text[568,570] attr[573,583|585,591|584,585|591,592]" open[570,593|571,572] attr[599,604|606,607|605,606|607,608]" attr[609,615|617,618|616,617|618,619]" attr[620,630|632,638|631,632|638,639]" open[593,641|594,598|639,640]/ close[641,645|643,644] text[645,646] close[646,652|648,651] text[652,653] end=653
```

## parses: tree

```
Document[0,653]
  childNodes: Element[0,652] name="svg" name[1,4] content[40,646] startTag[0,40] endTag[646,652]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,160] name="filter" name[43,49] content[123,151] startTag[42,123] endTag[151,160]
      attributes[0]: Attribute[50,56] name="id" value="f" name[50,52] value[54,55]
      attributes[1]: Attribute[57,85] name="filterUnits" value="userSpaceOnUse" name[57,68] value[70,84]
      attributes[2]: Attribute[86,91] name="x" value="0" name[86,87] value[89,90]
      attributes[3]: Attribute[92,97] name="y" value="0" name[92,93] value[95,96]
      attributes[4]: Attribute[98,109] name="width" value="100" name[98,103] value[105,108]
      attributes[5]: Attribute[110,122] name="height" value="100" name[110,116] value[118,121]
      childNodes: Element[123,151] name="feFlood" selfClosing name[124,131] content[151,151] startTag[123,151]
        attributes: Attribute[132,149] name="flood-color" value="red" name[132,143] value[145,148]
    childNodes[2]: Text[160,162] value="\n\t"
    childNodes[3]: Element[162,255] name="text" name[163,167] content[182,248] startTag[162,182] endTag[248,255]
      attributes[0]: Attribute[168,174] name="x" value="10" name[168,169] value[171,173]
      attributes[1]: Attribute[175,181] name="y" value="50" name[175,176] value[178,180]
      childNodes[0]: Element[182,203] name="a" name[183,184] content[197,199] startTag[182,197] endTag[199,203]
        attributes: Attribute[185,196] name="opacity" value="0" name[185,192] value[194,195]
        childNodes: Text[197,199] value="XX"
      childNodes[1]: Element[203,247] name="tspan" name[204,209] content[210,239] startTag[203,210] endTag[239,247]
        childNodes: Element[210,239] name="a" name[211,212] content[233,235] startTag[210,233] endTag[235,239]
          attributes: Attribute[213,232] name="visibility" value="hidden" name[213,223] value[225,231]
          childNodes: Text[233,235] value="XX"
      childNodes[2]: Text[247,248] value="Y"
    childNodes[4]: Text[255,257] value="\n\t"
    childNodes[5]: Element[257,292] name="path" selfClosing name[258,262] content[292,292] startTag[257,292]
      attributes[0]: Attribute[263,273] name="d" value="M10 10" name[263,264] value[266,272]
      attributes[1]: Attribute[274,290] name="filter" value="url(#f)" name[274,280] value[282,289]
    childNodes[6]: Text[292,294] value="\n\t"
    childNodes[7]: Element[294,337] name="polyline" selfClosing name[295,303] content[337,337] startTag[294,337]
      attributes[0]: Attribute[304,318] name="points" value="10 10" name[304,310] value[312,317]
      attributes[1]: Attribute[319,335] name="filter" value="url(#f)" name[319,325] value[327,334]
    childNodes[8]: Text[337,339] value="\n\t"
    childNodes[9]: Element[339,406] name="rect" selfClosing name[340,344] content[406,406] startTag[339,406]
      attributes[0]: Attribute[345,355] name="width" value="10" name[345,350] value[352,354]
      attributes[1]: Attribute[356,367] name="height" value="10" name[356,362] value[364,366]
      attributes[2]: Attribute[368,387] name="visibility" value="hidden" name[368,378] value[380,386]
      attributes[3]: Attribute[388,404] name="filter" value="url(#f)" name[388,394] value[396,403]
    childNodes[10]: Text[406,408] value="\n\t"
    childNodes[11]: Element[408,482] name="switch" name[409,415] content[416,473] startTag[408,416] endTag[473,482]
      childNodes: Element[416,473] name="a" name[417,418] content[419,469] startTag[416,419] endTag[469,473]
        childNodes[0]: Element[419,455] name="circle" selfClosing name[420,426] content[455,455] startTag[419,455]
          attributes[0]: Attribute[427,433] name="r" value="30" name[427,428] value[430,432]
          attributes[1]: Attribute[434,453] name="visibility" value="hidden" name[434,444] value[446,452]
        childNodes[1]: Element[455,469] name="text" name[456,460] content[461,462] startTag[455,461] endTag[462,469]
          childNodes: Text[461,462] value="A"
    childNodes[12]: Text[482,484] value="\n\t"
    childNodes[13]: Element[484,528] name="polyline" selfClosing name[485,493] content[528,528] startTag[484,528]
      attributes[0]: Attribute[494,508] name="points" value="10 10" name[494,500] value[502,507]
      attributes[1]: Attribute[509,526] name="marker-end" value="none" name[509,519] value[521,525]
    childNodes[14]: Text[528,530] value="\n\t"
    childNodes[15]: Element[530,568] name="path" selfClosing name[531,535] content[568,568] startTag[530,568]
      attributes[0]: Attribute[536,546] name="d" value="M10 10" name[536,537] value[539,545]
      attributes[1]: Attribute[547,566] name="marker-start" value="none" name[547,559] value[561,565]
    childNodes[16]: Text[568,570] value="\n\t"
    childNodes[17]: Element[570,645] name="g" name[571,572] content[593,641] startTag[570,593] endTag[641,645]
      attributes: Attribute[573,592] name="visibility" value="hidden" name[573,583] value[585,591]
      childNodes: Element[593,641] name="rect" selfClosing name[594,598] content[641,641] startTag[593,641]
        attributes[0]: Attribute[599,608] name="width" value="5" name[599,604] value[606,607]
        attributes[1]: Attribute[609,619] name="height" value="5" name[609,615] value[617,618]
        attributes[2]: Attribute[620,639] name="visibility" value="hidden" name[620,630] value[632,638]
    childNodes[18]: Text[645,646] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<filter
  id="f" filterUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"
><feFlood flood-color="red"/></filter>
	<text x="10" y="50"><a opacity="0">XX</a><tspan><a visibility="hidden">XX</a></tspan>Y</text>
	<path d="M10 10" filter="url(#f)"/>
	<polyline points="10 10" filter="url(#f)"/>
	<rect width="10" height="10" visibility="hidden" filter="url(#f)"/>
	<switch><a><circle r="30" visibility="hidden"/><text>A</text></a></switch>
	<polyline points="10 10" marker-end="none"/>
	<path d="M10 10" marker-start="none"/>
	<g visibility="hidden"><rect width="5" height="5" visibility="hidden"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><filter id="f" filterUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><feFlood flood-color="red"/></filter><text x="10" y="50"><a opacity="0">XX</a><tspan><a visibility="hidden">XX</a></tspan>Y</text><path d="M10 10" filter="url(#f)"/><polyline points="10 10" filter="url(#f)"/><rect width="10" height="10" visibility="hidden" filter="url(#f)"/><switch><a><circle r="30" visibility="hidden"/><text>A</text></a></switch></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<filter id="f" filterUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><feFlood flood-color="red"/></filter>
	<text x="10" y="50"><a opacity="0">XX</a><tspan><a visibility="hidden">XX</a></tspan>Y</text>
	<path d="M10 10" filter="url(#f)"/>
	<polyline points="10 10" filter="url(#f)"/>
	<rect width="10" height="10" visibility="hidden" filter="url(#f)"/>
	<switch><a><circle r="30" visibility="hidden"/><text>A</text></a></switch>
	<polyline points="10 10" marker-end="none"/>
	<path d="M10 10" marker-start="none"/>
	<g visibility="hidden"><rect width="5" height="5" visibility="hidden"/></g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<filter id="f" filterUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><feFlood flood-color="red"/></filter>
	<text x="10" y="50"><a opacity="0">XX</a><tspan><a visibility="hidden">XX</a></tspan>Y</text>
	<path d="M10 10" filter="url(#f)"/>
	<polyline points="10 10" filter="url(#f)"/>
	<rect width="10" height="10" visibility="hidden" filter="url(#f)"/>
	<switch><a><circle r="30" visibility="hidden"/><text>A</text></a></switch>
	<polyline points="10 10" marker-end="none"/>
	<path d="M10 10" marker-start="none"/>
	<g visibility="hidden"><rect width="5" height="5" visibility="hidden"/></g>
</svg>

```
