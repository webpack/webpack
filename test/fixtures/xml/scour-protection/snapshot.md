## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,141] attr[147,149|151,156|150,151|156,157]" attr[158,159|161,166|160,161|166,167]" open[141,169|142,146|167,168]/ text[169,172] attr[178,180|182,187|181,182|187,188]" attr[189,190|192,197|191,192|197,198]" open[172,200|173,177|198,199]/ text[200,203] attr[209,211|213,218|212,213|218,219]" attr[220,221|223,228|222,223|228,229]" open[203,231|204,208|229,230]/ text[231,234] attr[240,242|244,249|243,244|249,250]" attr[251,252|254,259|253,254|259,260]" open[234,262|235,239|260,261]/ text[262,265] attr[271,273|275,284|274,275|284,285]" attr[286,287|289,294|288,289|294,295]" open[265,297|266,270|295,296]/ text[297,300] attr[306,308|310,319|309,310|319,320]" attr[321,322|324,329|323,324|329,330]" open[300,332|301,305|330,331]/ text[332,335] attr[341,343|345,354|344,345|354,355]" attr[356,357|359,364|358,359|364,365]" open[335,367|336,340|365,366]/ text[367,370] attr[375,385|387,393|386,387|393,394]" open[370,396|371,374|394,395]/ text[396,397] close[397,403|399,402] end=403
```

## parses: tree

```
Document[0,403]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,403] name="svg" name[56,59] content[138,397] startTag[55,138] endTag[397,403]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,141] value="\n  "
    childNodes[1]: Element[141,169] name="path" selfClosing name[142,146] content[169,169] startTag[141,169]
      attributes[0]: Attribute[147,157] name="id" value="path1" name[147,149] value[151,156]
      attributes[1]: Attribute[158,167] name="d" value="m1,1z" name[158,159] value[161,166]
    childNodes[2]: Text[169,172] value="\n  "
    childNodes[3]: Element[172,200] name="path" selfClosing name[173,177] content[200,200] startTag[172,200]
      attributes[0]: Attribute[178,188] name="id" value="path2" name[178,180] value[182,187]
      attributes[1]: Attribute[189,198] name="d" value="m1,1z" name[189,190] value[192,197]
    childNodes[4]: Text[200,203] value="\n  "
    childNodes[5]: Element[203,231] name="path" selfClosing name[204,208] content[231,231] startTag[203,231]
      attributes[0]: Attribute[209,219] name="id" value="path3" name[209,211] value[213,218]
      attributes[1]: Attribute[220,229] name="d" value="m1,1z" name[220,221] value[223,228]
    childNodes[6]: Text[231,234] value="\n  "
    childNodes[7]: Element[234,262] name="path" selfClosing name[235,239] content[262,262] startTag[234,262]
      attributes[0]: Attribute[240,250] name="id" value="path4" name[240,242] value[244,249]
      attributes[1]: Attribute[251,260] name="d" value="m1,1z" name[251,252] value[254,259]
    childNodes[8]: Text[262,265] value="\n  "
    childNodes[9]: Element[265,297] name="path" selfClosing name[266,270] content[297,297] startTag[265,297]
      attributes[0]: Attribute[271,285] name="id" value="p:mypath1" name[271,273] value[275,284]
      attributes[1]: Attribute[286,295] name="d" value="m1,1z" name[286,287] value[289,294]
    childNodes[10]: Text[297,300] value="\n  "
    childNodes[11]: Element[300,332] name="path" selfClosing name[301,305] content[332,332] startTag[300,332]
      attributes[0]: Attribute[306,320] name="id" value="p_mypath1" name[306,308] value[310,319]
      attributes[1]: Attribute[321,330] name="d" value="m1,1z" name[321,322] value[324,329]
    childNodes[12]: Text[332,335] value="\n  "
    childNodes[13]: Element[335,367] name="path" selfClosing name[336,340] content[367,367] startTag[335,367]
      attributes[0]: Attribute[341,355] name="id" value="otherpath" name[341,343] value[345,354]
      attributes[1]: Attribute[356,365] name="d" value="m1,1z" name[356,357] value[359,364]
    childNodes[14]: Text[367,370] value="\n  "
    childNodes[15]: Element[370,396] name="use" selfClosing name[371,374] content[396,396] startTag[370,396]
      attributes: Attribute[375,394] name="xlink:href" value="#path1" name[375,385] value[387,393]
    childNodes[16]: Text[396,397] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <path id="path1" d="m1,1z"/>
  <path id="path2" d="m1,1z"/>
  <path id="path3" d="m1,1z"/>
  <path id="path4" d="m1,1z"/>
  <path id="p:mypath1" d="m1,1z"/>
  <path id="p_mypath1" d="m1,1z"/>
  <path id="otherpath" d="m1,1z"/>
  <use xlink:href="#path1"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <path id="path1" d="m1,1z"/>
  <path id="path2" d="m1,1z"/>
  <path id="path3" d="m1,1z"/>
  <path id="path4" d="m1,1z"/>
  <path id="p:mypath1" d="m1,1z"/>
  <path id="p_mypath1" d="m1,1z"/>
  <path id="otherpath" d="m1,1z"/>
  <use xlink:href="#path1"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><path d="m1 1z" id="path1"/><path d="m1 1z" id="path2"/><path d="m1 1z" id="path3"/><path d="m1 1z" id="path4"/><path d="m1 1z" id="p:mypath1"/><path d="m1 1z" id="p_mypath1"/><path d="m1 1z" id="otherpath"/><use xlink:href="#path1"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <path id="path1" d="m1,1z"/>
  <path id="path2" d="m1,1z"/>
  <path id="path3" d="m1,1z"/>
  <path id="path4" d="m1,1z"/>
  <path id="p:mypath1" d="m1,1z"/>
  <path id="p_mypath1" d="m1,1z"/>
  <path id="otherpath" d="m1,1z"/>
  <use xlink:href="#path1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <path id="path1" d="m1,1z"/>
  <path id="path2" d="m1,1z"/>
  <path id="path3" d="m1,1z"/>
  <path id="path4" d="m1,1z"/>
  <path id="p:mypath1" d="m1,1z"/>
  <path id="p_mypath1" d="m1,1z"/>
  <path id="otherpath" d="m1,1z"/>
  <use xlink:href="#path1"/>
</svg>
```
