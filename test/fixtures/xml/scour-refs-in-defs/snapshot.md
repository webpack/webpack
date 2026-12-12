## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,115|103,104|115,116]" attr[117,128|130,158|129,130|158,159]" open[55,160|56,59] text[160,163] open[163,169|164,168] text[169,173] attr[179,181|183,184|182,183|184,185]" attr[186,192|194,201|193,194|201,202]" attr[203,204|206,218|205,206|218,219]" open[173,221|174,178|219,220]/ text[221,225] attr[228,230|232,233|231,232|233,234]" open[225,235|226,227] attr[240,250|252,254|251,252|254,255]" open[235,257|236,239|255,256]/ text[257,258] attr[264,270|272,279|271,272|279,280]" attr[281,282|284,296|283,284|296,297]" open[258,299|259,263|297,298]/ close[299,303|301,302] text[303,306] close[306,313|308,312] text[313,316] attr[321,331|333,335|332,333|335,336]" open[316,338|317,320|336,337]/ text[338,339] close[339,345|341,344] text[345,346] end=346
```

## parses: tree

```
Document[0,346]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,345] name="svg" name[56,59] content[160,339] startTag[55,160] endTag[339,345]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,116] name="viewBox" value="0 0 100 100" name[95,102] value[104,115]
    attributes[2]: Attribute[117,159] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[117,128] value[130,158]
    childNodes[0]: Text[160,163] value="\n  "
    childNodes[1]: Element[163,313] name="defs" name[164,168] content[169,306] startTag[163,169] endTag[306,313]
      childNodes[0]: Text[169,173] value="\n   "
      childNodes[1]: Element[173,221] name="path" selfClosing name[174,178] content[221,221] startTag[173,221]
        attributes[0]: Attribute[179,185] name="id" value="L" name[179,181] value[183,184]
        attributes[1]: Attribute[186,202] name="stroke" value="#000000" name[186,192] value[194,201]
        attributes[2]: Attribute[203,219] name="d" value="M0,0 100,100" name[203,204] value[206,218]
      childNodes[2]: Text[221,225] value="\n   "
      childNodes[3]: Element[225,303] name="g" name[226,227] content[235,299] startTag[225,235] endTag[299,303]
        attributes: Attribute[228,234] name="id" value="G" name[228,230] value[232,233]
        childNodes[0]: Element[235,257] name="use" selfClosing name[236,239] content[257,257] startTag[235,257]
          attributes: Attribute[240,255] name="xlink:href" value="#L" name[240,250] value[252,254]
        childNodes[1]: Text[257,258] value=" "
        childNodes[2]: Element[258,299] name="path" selfClosing name[259,263] content[299,299] startTag[258,299]
          attributes[0]: Attribute[264,280] name="stroke" value="#000000" name[264,270] value[272,279]
          attributes[1]: Attribute[281,297] name="d" value="M0,100 100,0" name[281,282] value[284,296]
      childNodes[4]: Text[303,306] value="\n  "
    childNodes[2]: Text[313,316] value="\n  "
    childNodes[3]: Element[316,338] name="use" selfClosing name[317,320] content[338,338] startTag[316,338]
      attributes: Attribute[321,336] name="xlink:href" value="#G" name[321,331] value[333,335]
    childNodes[4]: Text[338,339] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"
  xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <defs>
   <path id="L" stroke="#000000" d="M0,0 100,100"/>
   <g id="G"><use xlink:href="#L"/> <path stroke="#000000" d="M0,100 100,0"/></g>
  </defs>
  <use xlink:href="#G"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
   <path id="L" stroke="#000000" d="M0,0 100,100"/>
   <g id="G"><use xlink:href="#L"/> <path stroke="#000000" d="M0,100 100,0"/></g>
  </defs>
  <use xlink:href="#G"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><path d="M0 0l100 100" id="L" stroke="#000000"/><g id="G"><use xlink:href="#L"/><path d="M0 100 100 0" stroke="#000000"/></g></defs><use xlink:href="#G"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
   <path id="L" stroke="#000000" d="M0,0 100,100"/>
   <g id="G"><use xlink:href="#L"/> <path stroke="#000000" d="M0,100 100,0"/></g>
  </defs>
  <use xlink:href="#G"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
   <path id="L" stroke="#000000" d="M0,0 100,100"/>
   <g id="G"><use xlink:href="#L"/> <path stroke="#000000" d="M0,100 100,0"/></g>
  </defs>
  <use xlink:href="#G"/>
</svg>

```
