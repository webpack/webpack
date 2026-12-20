## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" attr[79,90|93,121|92,93|121,122]" attr[123,128|130,133|129,130|133,134]" attr[135,141|143,146|142,143|146,147]" open[39,148|40,43] text[148,151] attr[157,158|160,162|159,160|162,163]" attr[164,165|167,169|166,167|169,170]" open[151,171|152,156] text[171,194] close[194,201|196,200] text[201,204] attr[211,213|215,218|214,215|218,219]" attr[220,221|223,225|222,223|225,226]" attr[227,228|230,232|229,230|232,233]" attr[234,239|241,244|240,241|244,245]" attr[246,252|254,256|253,254|256,257]" attr[258,268|270,280|269,270|280,281]" open[204,283|205,210|281,282]/ text[283,286] attr[293,295|297,300|296,297|300,301]" attr[302,303|305,307|304,305|307,308]" attr[309,310|312,314|311,312|314,315]" attr[316,321|323,326|322,323|326,327]" attr[328,334|336,338|335,336|338,339]" attr[340,350|352,362|351,352|362,363]" open[286,365|287,292|363,364]/ text[365,368] attr[375,377|379,382|378,379|382,383]" attr[384,385|387,389|386,387|389,390]" attr[391,392|394,397|393,394|397,398]" attr[399,404|406,409|405,406|409,410]" attr[411,417|419,421|418,419|421,422]" attr[423,433|435,445|434,435|445,446]" open[368,448|369,374|446,447]/ text[448,449] close[449,455|451,454] end=455
```

## parses: tree

```
Document[0,455]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,455] name="svg" name[40,43] content[148,449] startTag[39,148] endTag[449,455]
    attributes[0]: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    attributes[1]: Attribute[79,122] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[79,90] value[93,121]
    attributes[2]: Attribute[123,134] name="width" value="170" name[123,128] value[130,133]
    attributes[3]: Attribute[135,147] name="height" value="210" name[135,141] value[143,146]
    childNodes[0]: Text[148,151] value="\n  "
    childNodes[1]: Element[151,201] name="text" name[152,156] content[171,194] startTag[151,171] endTag[194,201]
      attributes[0]: Attribute[157,163] name="x" value="10" name[157,158] value[160,162]
      attributes[1]: Attribute[164,170] name="y" value="20" name[164,165] value[167,169]
      childNodes: Text[171,194] value="Three different formats"
    childNodes[2]: Text[201,204] value="\n  "
    childNodes[3]: Element[204,283] name="image" selfClosing name[205,210] content[283,283] startTag[204,283]
      attributes[0]: Attribute[211,219] name="id" value="png" name[211,213] value[215,218]
      attributes[1]: Attribute[220,226] name="x" value="10" name[220,221] value[223,225]
      attributes[2]: Attribute[227,233] name="y" value="30" name[227,228] value[230,232]
      attributes[3]: Attribute[234,245] name="width" value="150" name[234,239] value[241,244]
      attributes[4]: Attribute[246,257] name="height" value="50" name[246,252] value[254,256]
      attributes[5]: Attribute[258,281] name="xlink:href" value="raster.png" name[258,268] value[270,280]
    childNodes[4]: Text[283,286] value="\n  "
    childNodes[5]: Element[286,365] name="image" selfClosing name[287,292] content[365,365] startTag[286,365]
      attributes[0]: Attribute[293,301] name="id" value="gif" name[293,295] value[297,300]
      attributes[1]: Attribute[302,308] name="x" value="10" name[302,303] value[305,307]
      attributes[2]: Attribute[309,315] name="y" value="90" name[309,310] value[312,314]
      attributes[3]: Attribute[316,327] name="width" value="150" name[316,321] value[323,326]
      attributes[4]: Attribute[328,339] name="height" value="50" name[328,334] value[336,338]
      attributes[5]: Attribute[340,363] name="xlink:href" value="raster.gif" name[340,350] value[352,362]
    childNodes[6]: Text[365,368] value="\n  "
    childNodes[7]: Element[368,448] name="image" selfClosing name[369,374] content[448,448] startTag[368,448]
      attributes[0]: Attribute[375,383] name="id" value="jpg" name[375,377] value[379,382]
      attributes[1]: Attribute[384,390] name="x" value="10" name[384,385] value[387,389]
      attributes[2]: Attribute[391,398] name="y" value="150" name[391,392] value[394,397]
      attributes[3]: Attribute[399,410] name="width" value="150" name[399,404] value[406,409]
      attributes[4]: Attribute[411,422] name="height" value="50" name[411,417] value[419,421]
      attributes[5]: Attribute[423,446] name="xlink:href" value="raster.jpg" name[423,433] value[435,445]
    childNodes[8]: Text[448,449] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink"
  width="170" height="210"
>
  <text x="10" y="20">Three different formats</text>
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image id="gif" x="10" y="90" width="150" height="50" xlink:href="raster.gif"/>
  <image id="jpg" x="10" y="150" width="150" height="50" xlink:href="raster.jpg"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="170" height="210">
  <text x="10" y="20">Three different formats</text>
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image id="gif" x="10" y="90" width="150" height="50" xlink:href="raster.gif"/>
  <image id="jpg" x="10" y="150" width="150" height="50" xlink:href="raster.jpg"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg height="210" width="170" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><text x="10" y="20">Three different formats</text><image height="50" width="150" x="10" y="30" id="png" xlink:href="raster.png"/><image height="50" width="150" x="10" y="90" id="gif" xlink:href="raster.gif"/><image height="50" width="150" x="10" y="150" id="jpg" xlink:href="raster.jpg"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="170" height="210">
  <text x="10" y="20">Three different formats</text>
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image id="gif" x="10" y="90" width="150" height="50" xlink:href="raster.gif"/>
  <image id="jpg" x="10" y="150" width="150" height="50" xlink:href="raster.jpg"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink" width="170" height="210">
  <text x="10" y="20">Three different formats</text>
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"/>
  <image id="gif" x="10" y="90" width="150" height="50" xlink:href="raster.gif"/>
  <image id="jpg" x="10" y="150" width="150" height="50" xlink:href="raster.jpg"/>
</svg>
```
