## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,68] attr[78,80|82,93|81,82|93,94]" open[68,95|69,77] text[95,100] attr[106,111|113,116|112,113|116,117]" attr[118,124|126,129|125,126|129,130]" attr[131,138|140,141|139,140|141,142]" open[100,144|101,105|142,143]/ text[144,147] close[147,158|149,157] text[158,161] attr[167,168|170,173|169,170|173,174]" attr[175,176|178,181|177,178|181,182]" attr[183,188|190,192|189,190|192,193]" attr[194,200|202,204|201,202|204,205]" attr[206,210|212,215|211,212|215,216]" open[161,218|162,166|216,217]/ text[218,221] attr[227,232|234,237|233,234|237,238]" attr[239,245|247,250|246,247|250,251]" attr[252,256|258,262|257,258|262,263]" attr[264,273|275,292|274,275|292,293]" open[221,295|222,226|293,294]/ text[295,296] close[296,302|298,301] text[302,303] end=303
```

## parses: tree

```
Document[0,303]
  childNodes: Element[0,302] name="svg" name[1,4] content[65,296] startTag[0,65] endTag[296,302]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,68] value="\n  "
    childNodes[1]: Element[68,158] name="clipPath" name[69,77] content[95,147] startTag[68,95] endTag[147,158]
      attributes: Attribute[78,94] name="id" value="opacityclip" name[78,80] value[82,93]
      childNodes[0]: Text[95,100] value="\n    "
      childNodes[1]: Element[100,144] name="rect" selfClosing name[101,105] content[144,144] startTag[100,144]
        attributes[0]: Attribute[106,117] name="width" value="100" name[106,111] value[113,116]
        attributes[1]: Attribute[118,130] name="height" value="100" name[118,124] value[126,129]
        attributes[2]: Attribute[131,142] name="opacity" value="0" name[131,138] value[140,141]
      childNodes[2]: Text[144,147] value="\n  "
    childNodes[2]: Text[158,161] value="\n  "
    childNodes[3]: Element[161,218] name="rect" selfClosing name[162,166] content[218,218] startTag[161,218]
      attributes[0]: Attribute[167,174] name="x" value="0.5" name[167,168] value[170,173]
      attributes[1]: Attribute[175,182] name="y" value="0.5" name[175,176] value[178,181]
      attributes[2]: Attribute[183,193] name="width" value="99" name[183,188] value[190,192]
      attributes[3]: Attribute[194,205] name="height" value="99" name[194,200] value[202,204]
      attributes[4]: Attribute[206,216] name="fill" value="red" name[206,210] value[212,215]
    childNodes[4]: Text[218,221] value="\n  "
    childNodes[5]: Element[221,295] name="rect" selfClosing name[222,226] content[295,295] startTag[221,295]
      attributes[0]: Attribute[227,238] name="width" value="100" name[227,232] value[234,237]
      attributes[1]: Attribute[239,251] name="height" value="100" name[239,245] value[247,250]
      attributes[2]: Attribute[252,263] name="fill" value="lime" name[252,256] value[258,262]
      attributes[3]: Attribute[264,293] name="clip-path" value="url(#opacityclip)" name[264,273] value[275,292]
    childNodes[6]: Text[295,296] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <clipPath id="opacityclip">
    <rect width="100" height="100" opacity="0"/>
  </clipPath>
  <rect x="0.5" y="0.5" width="99" height="99" fill="red"/>
  <rect width="100" height="100" fill="lime" clip-path="url(#opacityclip)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="360" width="480" xmlns="http://www.w3.org/2000/svg"><clipPath id="opacityclip"><path d="M0 0h100v100H0z" opacity="0"/></clipPath><path d="M.5.5h99v99h-99" fill="red"/><path d="M0 0h100v100H0" fill="lime" clip-path="url(#opacityclip)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
