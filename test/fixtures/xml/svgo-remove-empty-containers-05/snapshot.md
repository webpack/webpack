## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,68] attr[74,76|78,86|77,78|86,87]" open[68,90|69,73|88,89]/ text[90,93] attr[99,100|102,105|101,102|105,106]" attr[107,108|110,113|109,110|113,114]" attr[115,120|122,125|121,122|125,126]" attr[127,133|135,138|134,135|138,139]" attr[140,144|146,151|145,146|151,152]" open[93,155|94,98|153,154]/ text[155,158] attr[164,165|167,170|166,167|170,171]" attr[172,173|175,178|174,175|178,179]" attr[180,185|187,190|186,187|190,191]" attr[192,198|200,203|199,200|203,204]" attr[205,209|211,214|210,211|214,215]" attr[216,220|222,236|221,222|236,237]" open[158,240|159,163|238,239]/ text[240,241] close[241,247|243,246] text[247,248] end=248
```

## parses: tree

```
Document[0,248]
  childNodes: Element[0,247] name="svg" name[1,4] content[65,241] startTag[0,65] endTag[241,247]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,68] value="\n  "
    childNodes[1]: Element[68,90] name="mask" selfClosing name[69,73] content[90,90] startTag[68,90]
      attributes: Attribute[74,87] name="id" value="testMask" name[74,76] value[78,86]
    childNodes[2]: Text[90,93] value="\n  "
    childNodes[3]: Element[93,155] name="rect" selfClosing name[94,98] content[155,155] startTag[93,155]
      attributes[0]: Attribute[99,106] name="x" value="100" name[99,100] value[102,105]
      attributes[1]: Attribute[107,114] name="y" value="100" name[107,108] value[110,113]
      attributes[2]: Attribute[115,126] name="width" value="250" name[115,120] value[122,125]
      attributes[3]: Attribute[127,139] name="height" value="150" name[127,133] value[135,138]
      attributes[4]: Attribute[140,152] name="fill" value="green" name[140,144] value[146,151]
    childNodes[4]: Text[155,158] value="\n  "
    childNodes[5]: Element[158,240] name="rect" selfClosing name[159,163] content[240,240] startTag[158,240]
      attributes[0]: Attribute[164,171] name="x" value="100" name[164,165] value[167,170]
      attributes[1]: Attribute[172,179] name="y" value="100" name[172,173] value[175,178]
      attributes[2]: Attribute[180,191] name="width" value="250" name[180,185] value[187,190]
      attributes[3]: Attribute[192,204] name="height" value="150" name[192,198] value[200,203]
      attributes[4]: Attribute[205,215] name="fill" value="red" name[205,209] value[211,214]
      attributes[5]: Attribute[216,237] name="mask" value="url(#testMask)" name[216,220] value[222,236]
    childNodes[6]: Text[240,241] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <mask id="testMask"/>
  <rect x="100" y="100" width="250" height="150" fill="green"/>
  <rect x="100" y="100" width="250" height="150" fill="red" mask="url(#testMask)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="360" width="480" xmlns="http://www.w3.org/2000/svg"><mask id="testMask"/><path d="M100 100H350V250H100" fill="green"/><path d="M100 100H350V250H100" fill="red" mask="url(#testMask)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
