## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,140] open[140,146|141,145] text[146,149] attr[157,159|161,163|160,161|163,164]" attr[165,171|173,177|172,173|177,178]" open[149,179|150,156] text[179,183] attr[189,194|196,199|195,196|199,200]" attr[201,207|209,212|208,209|212,213]" open[183,215|184,188|213,214]/ text[215,218] close[218,227|220,226] text[227,230] attr[238,240|242,244|241,242|244,245]" attr[246,252|254,255|253,254|255,256]" open[230,257|231,237] text[257,261] attr[267,272|274,277|273,274|277,278]" attr[279,285|287,290|286,287|290,291]" open[261,293|262,266|291,292]/ text[293,296] close[296,305|298,304] text[305,307] close[307,314|309,313] text[314,316] attr[322,324|326,329|325,326|329,330]" attr[331,333|335,338|334,335|338,339]" attr[340,345|347,388|346,347|388,389]" attr[390,396|398,402|397,398|402,403]" open[316,406|317,321|404,405]/ text[406,407] close[407,413|409,412] text[413,414] end=414
```

## parses: tree

```
Document[0,414]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,413] name="svg" name[56,59] content[138,407] startTag[55,138] endTag[407,413]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,140] value="\n "
    childNodes[1]: Element[140,314] name="defs" name[141,145] content[146,307] startTag[140,146] endTag[307,314]
      childNodes[0]: Text[146,149] value="\n  "
      childNodes[1]: Element[149,227] name="marker" name[150,156] content[179,218] startTag[149,179] endTag[218,227]
        attributes[0]: Attribute[157,164] name="id" value="m1" name[157,159] value[161,163]
        attributes[1]: Attribute[165,178] name="orient" value="auto" name[165,171] value[173,177]
        childNodes[0]: Text[179,183] value="\n   "
        childNodes[1]: Element[183,215] name="rect" selfClosing name[184,188] content[215,215] startTag[183,215]
          attributes[0]: Attribute[189,200] name="width" value="200" name[189,194] value[196,199]
          attributes[1]: Attribute[201,213] name="height" value="100" name[201,207] value[209,212]
        childNodes[2]: Text[215,218] value="\n  "
      childNodes[2]: Text[227,230] value="\n  "
      childNodes[3]: Element[230,305] name="marker" name[231,237] content[257,296] startTag[230,257] endTag[296,305]
        attributes[0]: Attribute[238,245] name="id" value="m2" name[238,240] value[242,244]
        attributes[1]: Attribute[246,256] name="orient" value="0" name[246,252] value[254,255]
        childNodes[0]: Text[257,261] value="\n   "
        childNodes[1]: Element[261,293] name="rect" selfClosing name[262,266] content[293,293] startTag[261,293]
          attributes[0]: Attribute[267,278] name="width" value="200" name[267,272] value[274,277]
          attributes[1]: Attribute[279,291] name="height" value="100" name[279,285] value[287,290]
        childNodes[2]: Text[293,296] value="\n  "
      childNodes[4]: Text[305,307] value="\n "
    childNodes[2]: Text[314,316] value="\n "
    childNodes[3]: Element[316,406] name="line" selfClosing name[317,321] content[406,406] startTag[316,406]
      attributes[0]: Attribute[322,330] name="x2" value="100" name[322,324] value[326,329]
      attributes[1]: Attribute[331,339] name="y2" value="100" name[331,333] value[335,338]
      attributes[2]: Attribute[340,389] name="style" value="marker-start:url(#m1);marker-end:url(#m2)" name[340,345] value[347,388]
      attributes[3]: Attribute[390,403] name="stroke" value="#000" name[390,396] value[398,402]
    childNodes[4]: Text[406,407] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
 <defs>
  <marker id="m1" orient="auto">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" orient="0">
   <rect width="200" height="100"/>
  </marker>
 </defs>
 <line
  x2="100" y2="100" style="marker-start:url(#m1);marker-end:url(#m2)"
  stroke="#000"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <marker id="m1" orient="auto">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" orient="0">
   <rect width="200" height="100"/>
  </marker>
 </defs>
 <line x2="100" y2="100" style="marker-start:url(#m1);marker-end:url(#m2)" stroke="#000"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker id="m1" orient="auto"><rect height="100" width="200"/></marker><marker id="m2" orient="0"><rect height="100" width="200"/></marker><line stroke="#000" style="marker-start:url(#m1);marker-end:url(#m2)" x2="100" y2="100"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <marker id="m1" orient="auto">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" orient="0">
   <rect width="200" height="100"/>
  </marker>
 </defs>
 <line x2="100" y2="100" style="marker-start:url(#m1);marker-end:url(#m2)" stroke="#000"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <marker id="m1" orient="auto">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" orient="0">
   <rect width="200" height="100"/>
  </marker>
 </defs>
 <line x2="100" y2="100" style="marker-start:url(#m1);marker-end:url(#m2)" stroke="#000" />
</svg>

```
