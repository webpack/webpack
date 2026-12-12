## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,140] open[140,146|141,145] text[146,149] attr[157,159|161,163|160,161|163,164]" attr[165,170|172,188|171,172|188,189]" open[149,190|150,156] text[190,194] attr[200,205|207,210|206,207|210,211]" attr[212,218|220,223|219,220|223,224]" open[194,226|195,199|224,225]/ text[226,229] close[229,238|231,237] text[238,241] attr[249,251|253,255|252,253|255,256]" attr[257,262|264,279|263,264|279,280]" open[241,281|242,248] text[281,285] attr[291,296|298,301|297,298|301,302]" attr[303,309|311,314|310,311|314,315]" open[285,317|286,290|315,316]/ text[317,320] close[320,329|322,328] text[329,331] close[331,338|333,337] text[338,340] attr[346,348|350,353|349,350|353,354]" attr[355,357|359,362|358,359|362,363]" attr[364,369|371,412|370,371|412,413]" attr[414,420|422,426|421,422|426,427]" open[340,430|341,345|428,429]/ text[430,431] close[431,437|433,436] text[437,438] end=438
```

## parses: tree

```
Document[0,438]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,437] name="svg" name[56,59] content[138,431] startTag[55,138] endTag[431,437]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,140] value="\n "
    childNodes[1]: Element[140,338] name="defs" name[141,145] content[146,331] startTag[140,146] endTag[331,338]
      childNodes[0]: Text[146,149] value="\n  "
      childNodes[1]: Element[149,238] name="marker" name[150,156] content[190,229] startTag[149,190] endTag[229,238]
        attributes[0]: Attribute[157,164] name="id" value="m1" name[157,159] value[161,163]
        attributes[1]: Attribute[165,189] name="style" value="overflow:visible" name[165,170] value[172,188]
        childNodes[0]: Text[190,194] value="\n   "
        childNodes[1]: Element[194,226] name="rect" selfClosing name[195,199] content[226,226] startTag[194,226]
          attributes[0]: Attribute[200,211] name="width" value="200" name[200,205] value[207,210]
          attributes[1]: Attribute[212,224] name="height" value="100" name[212,218] value[220,223]
        childNodes[2]: Text[226,229] value="\n  "
      childNodes[2]: Text[238,241] value="\n  "
      childNodes[3]: Element[241,329] name="marker" name[242,248] content[281,320] startTag[241,281] endTag[320,329]
        attributes[0]: Attribute[249,256] name="id" value="m2" name[249,251] value[253,255]
        attributes[1]: Attribute[257,280] name="style" value="overflow:hidden" name[257,262] value[264,279]
        childNodes[0]: Text[281,285] value="\n   "
        childNodes[1]: Element[285,317] name="rect" selfClosing name[286,290] content[317,317] startTag[285,317]
          attributes[0]: Attribute[291,302] name="width" value="200" name[291,296] value[298,301]
          attributes[1]: Attribute[303,315] name="height" value="100" name[303,309] value[311,314]
        childNodes[2]: Text[317,320] value="\n  "
      childNodes[4]: Text[329,331] value="\n "
    childNodes[2]: Text[338,340] value="\n "
    childNodes[3]: Element[340,430] name="line" selfClosing name[341,345] content[430,430] startTag[340,430]
      attributes[0]: Attribute[346,354] name="x2" value="100" name[346,348] value[350,353]
      attributes[1]: Attribute[355,363] name="y2" value="100" name[355,357] value[359,362]
      attributes[2]: Attribute[364,413] name="style" value="marker-start:url(#m1);marker-end:url(#m2)" name[364,369] value[371,412]
      attributes[3]: Attribute[414,427] name="stroke" value="#000" name[414,420] value[422,426]
    childNodes[4]: Text[430,431] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
 <defs>
  <marker id="m1" style="overflow:visible">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" style="overflow:hidden">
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
  <marker id="m1" style="overflow:visible">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" style="overflow:hidden">
   <rect width="200" height="100"/>
  </marker>
 </defs>
 <line x2="100" y2="100" style="marker-start:url(#m1);marker-end:url(#m2)" stroke="#000"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker style="overflow:visible" id="m1"><rect height="100" width="200"/></marker><marker style="overflow:hidden" id="m2"><rect height="100" width="200"/></marker><line style="marker-start:url(#m1);marker-end:url(#m2)" stroke="#000" x2="100" y2="100"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
 <defs>
  <marker id="m1" style="overflow:visible">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" style="overflow:hidden">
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
  <marker id="m1" style="overflow:visible">
   <rect width="200" height="100"/>
  </marker>
  <marker id="m2" style="overflow:hidden">
   <rect width="200" height="100"/>
  </marker>
 </defs>
 <line x2="100" y2="100" style="marker-start:url(#m1);marker-end:url(#m2)" stroke="#000" />
</svg>

```
