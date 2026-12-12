## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,67|69,72|68,69|72,73]" attr[74,81|83,94|82,83|94,95]" attr[96,101|103,129|102,103|129,130]" open[55,131|56,59] text[131,134] attr[140,142|144,149|143,144|149,150]" attr[151,152|154,197|153,154|197,198]" attr[199,203|205,209|204,205|209,210]" attr[211,217|219,223|218,219|223,224]" attr[225,237|239,240|238,239|240,241]" open[134,243|135,139|241,242]/ text[243,246] attr[252,254|256,262|255,256|262,263]" attr[264,265|267,293|266,267|293,294]" attr[295,299|301,305|300,301|305,306]" attr[307,313|315,318|314,315|318,319]" attr[320,332|334,335|333,334|335,336]" open[246,338|247,251|336,337]/ text[338,341] attr[347,349|351,357|350,351|357,358]" attr[359,360|362,400|361,362|400,401]" attr[402,406|408,412|407,408|412,413]" attr[414,420|422,427|421,422|427,428]" attr[429,441|443,444|442,443|444,445]" open[341,447|342,346|445,446]/ text[447,448] close[448,454|450,453] text[454,455] end=455
```

## parses: tree

```
Document[0,455]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,454] name="svg" name[56,59] content[131,448] startTag[55,131] endTag[448,454]
    attributes[0]: Attribute[60,73] name="version" value="1.1" name[60,67] value[69,72]
    attributes[1]: Attribute[74,95] name="viewBox" value="0 0 400 400" name[74,81] value[83,94]
    attributes[2]: Attribute[96,130] name="xmlns" value="http://www.w3.org/2000/svg" name[96,101] value[103,129]
    childNodes[0]: Text[131,134] value="\n  "
    childNodes[1]: Element[134,243] name="path" selfClosing name[135,139] content[243,243] startTag[134,243]
      attributes[0]: Attribute[140,150] name="id" value="path1" name[140,142] value[144,149]
      attributes[1]: Attribute[151,198] name="d" value="m10,100c50-50,50,50,100,0,50-50,50,50,100,0" name[151,152] value[154,197]
      attributes[2]: Attribute[199,210] name="fill" value="none" name[199,203] value[205,209]
      attributes[3]: Attribute[211,224] name="stroke" value="blue" name[211,217] value[219,223]
      attributes[4]: Attribute[225,241] name="stroke-width" value="5" name[225,237] value[239,240]
    childNodes[2]: Text[243,246] value="\n  "
    childNodes[3]: Element[246,338] name="path" selfClosing name[247,251] content[338,338] startTag[246,338]
      attributes[0]: Attribute[252,263] name="id" value="path2a" name[252,254] value[256,262]
      attributes[1]: Attribute[264,294] name="d" value="m200,200c0,0 200,100 200,0" name[264,265] value[267,293]
      attributes[2]: Attribute[295,306] name="fill" value="none" name[295,299] value[301,305]
      attributes[3]: Attribute[307,319] name="stroke" value="red" name[307,313] value[315,318]
      attributes[4]: Attribute[320,336] name="stroke-width" value="5" name[320,332] value[334,335]
    childNodes[4]: Text[338,341] value="\n  "
    childNodes[5]: Element[341,447] name="path" selfClosing name[342,346] content[447,447] startTag[341,447]
      attributes[0]: Attribute[347,358] name="id" value="path2b" name[347,349] value[351,357]
      attributes[1]: Attribute[359,401] name="d" value="m0,300s200-100 200,0c0,0 200,100 200,0" name[359,360] value[362,400]
      attributes[2]: Attribute[402,413] name="fill" value="none" name[402,406] value[408,412]
      attributes[3]: Attribute[414,428] name="stroke" value="green" name[414,420] value[422,427]
      attributes[4]: Attribute[429,445] name="stroke-width" value="5" name[429,441] value[443,444]
    childNodes[6]: Text[447,448] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path
  id="path1" d="m10,100c50-50,50,50,100,0,50-50,50,50,100,0" fill="none"
  stroke="blue" stroke-width="5"
/>
  <path
  id="path2a" d="m200,200c0,0 200,100 200,0" fill="none" stroke="red"
  stroke-width="5"
/>
  <path
  id="path2b" d="m0,300s200-100 200,0c0,0 200,100 200,0" fill="none"
  stroke="green" stroke-width="5"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path id="path1" d="m10,100c50-50,50,50,100,0,50-50,50,50,100,0" fill="none" stroke="blue" stroke-width="5"/>
  <path id="path2a" d="m200,200c0,0 200,100 200,0" fill="none" stroke="red" stroke-width="5"/>
  <path id="path2b" d="m0,300s200-100 200,0c0,0 200,100 200,0" fill="none" stroke="green" stroke-width="5"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><path d="m10 100c50-50 50 50 100 0s50 50 100 0" fill="none" id="path1" stroke="blue" stroke-width="5"/><path d="m200 200s200 100 200 0" fill="none" id="path2a" stroke="red" stroke-width="5"/><path d="m0 300s200-100 200 0c0 0 200 100 200 0" fill="none" id="path2b" stroke="green" stroke-width="5"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path id="path1" d="m10,100c50-50,50,50,100,0,50-50,50,50,100,0" fill="none" stroke="blue" stroke-width="5"/>
  <path id="path2a" d="m200,200c0,0 200,100 200,0" fill="none" stroke="red" stroke-width="5"/>
  <path id="path2b" d="m0,300s200-100 200,0c0,0 200,100 200,0" fill="none" stroke="green" stroke-width="5"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg version="1.1" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <path id="path1" d="m10,100c50-50,50,50,100,0,50-50,50,50,100,0" fill="none" stroke="blue" stroke-width="5"/>
  <path id="path2a" d="m200,200c0,0 200,100 200,0" fill="none" stroke="red" stroke-width="5"/>
  <path id="path2b" d="m0,300s200-100 200,0c0,0 200,100 200,0" fill="none" stroke="green" stroke-width="5"/>
</svg>

```
