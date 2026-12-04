## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" open[0,30|1,4] text[30,33] open[33,39|34,38] text[39,44] open[44,51|45,50] text[51,100] close[100,108|102,107] text[108,113] attr[121,123|125,138|124,125|138,139]" attr[140,151|153,155|152,153|155,156]" attr[157,169|171,173|170,171|173,174]" attr[175,179|181,182|180,181|182,183]" attr[184,188|190,191|189,190|191,192]" open[113,193|114,120] text[193,200] attr[206,207|209,227|208,209|227,228]" attr[229,235|237,242|236,237|242,243]" open[200,246|201,205|244,245]/ text[246,251] close[251,260|253,259] text[260,263] close[263,270|265,269] text[270,273] attr[279,280|282,293|281,282|293,294]" attr[295,301|303,308|302,303|308,309]" attr[310,320|322,341|321,322|341,342]" open[273,345|274,278|343,344]/ text[345,348] attr[354,355|357,368|356,357|368,369]" attr[370,376|378,383|377,378|383,384]" attr[385,395|397,416|396,397|416,417]" open[348,420|349,353|418,419]/ text[420,423] attr[429,430|432,443|431,432|443,444]" attr[445,451|453,458|452,453|458,459]" attr[460,465|467,468|466,467|468,469]" open[423,472|424,428|470,471]/ text[472,475] attr[481,482|484,495|483,484|495,496]" attr[497,503|505,510|504,505|510,511]" attr[512,517|519,520|518,519|520,521]" open[475,523|476,480|521,522]/ text[523,524] close[524,530|526,529] text[530,531] end=531
```

## parses: tree

```
Document[0,531]
  childNodes: Element[0,530] name="svg" name[1,4] content[30,524] startTag[0,30] endTag[524,530]
    attributes[0]: Attribute[5,16] name="width" value="100" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="100" name[17,23] value[25,28]
    childNodes[0]: Text[30,33] value="\n  "
    childNodes[1]: Element[33,270] name="defs" name[34,38] content[39,263] startTag[33,39] endTag[263,270]
      childNodes[0]: Text[39,44] value="\n    "
      childNodes[1]: Element[44,108] name="style" name[45,50] content[51,100] startTag[44,51] endTag[100,108]
        childNodes: Text[51,100] value="\n      .a {marker-end: url(#arrowhead_end);}\n    "
      childNodes[2]: Text[108,113] value="\n    "
      childNodes[3]: Element[113,260] name="marker" name[114,120] content[193,251] startTag[113,193] endTag[251,260]
        attributes[0]: Attribute[121,139] name="id" value="arrowhead_end" name[121,123] value[125,138]
        attributes[1]: Attribute[140,156] name="markerWidth" value="10" name[140,151] value[153,155]
        attributes[2]: Attribute[157,174] name="markerHeight" value="10" name[157,169] value[171,173]
        attributes[3]: Attribute[175,183] name="refX" value="6" name[175,179] value[181,182]
        attributes[4]: Attribute[184,192] name="refY" value="3" name[184,188] value[190,191]
        childNodes[0]: Text[193,200] value="\n      "
        childNodes[1]: Element[200,246] name="path" selfClosing name[201,205] content[246,246] startTag[200,246]
          attributes[0]: Attribute[206,228] name="d" value="M 0,0 l 6,3 l -6,3" name[206,207] value[209,227]
          attributes[1]: Attribute[229,243] name="stroke" value="black" name[229,235] value[237,242]
        childNodes[2]: Text[246,251] value="\n    "
      childNodes[4]: Text[260,263] value="\n  "
    childNodes[2]: Text[270,273] value="\n  "
    childNodes[3]: Element[273,345] name="path" selfClosing name[274,278] content[345,345] startTag[273,345]
      attributes[0]: Attribute[279,294] name="d" value="M 10,10 h50" name[279,280] value[282,293]
      attributes[1]: Attribute[295,309] name="stroke" value="black" name[295,301] value[303,308]
      attributes[2]: Attribute[310,342] name="marker-end" value="url(#arrowhead_end)" name[310,320] value[322,341]
    childNodes[4]: Text[345,348] value="\n  "
    childNodes[5]: Element[348,420] name="path" selfClosing name[349,353] content[420,420] startTag[348,420]
      attributes[0]: Attribute[354,369] name="d" value="M 10,50 h50" name[354,355] value[357,368]
      attributes[1]: Attribute[370,384] name="stroke" value="black" name[370,376] value[378,383]
      attributes[2]: Attribute[385,417] name="marker-end" value="url(#arrowhead_end)" name[385,395] value[397,416]
    childNodes[6]: Text[420,423] value="\n  "
    childNodes[7]: Element[423,472] name="path" selfClosing name[424,428] content[472,472] startTag[423,472]
      attributes[0]: Attribute[429,444] name="d" value="M 10,60 h60" name[429,430] value[432,443]
      attributes[1]: Attribute[445,459] name="stroke" value="black" name[445,451] value[453,458]
      attributes[2]: Attribute[460,469] name="class" value="a" name[460,465] value[467,468]
    childNodes[8]: Text[472,475] value="\n  "
    childNodes[9]: Element[475,523] name="path" selfClosing name[476,480] content[523,523] startTag[475,523]
      attributes[0]: Attribute[481,496] name="d" value="M 10,70 h60" name[481,482] value[484,495]
      attributes[1]: Attribute[497,511] name="stroke" value="black" name[497,503] value[505,510]
      attributes[2]: Attribute[512,521] name="class" value="a" name[512,517] value[519,520]
    childNodes[10]: Text[523,524] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="100" height="100">
  <defs>
    <style>
      .a {marker-end: url(#arrowhead_end);}
    </style>
    <marker id="arrowhead_end" markerWidth="10" markerHeight="10" refX="6" refY="3">
      <path d="M 0,0 l 6,3 l -6,3" stroke="black"/>
    </marker>
  </defs>
  <path d="M 10,10 h50" stroke="black" marker-end="url(#arrowhead_end)"/>
  <path d="M 10,50 h50" stroke="black" marker-end="url(#arrowhead_end)"/>
  <path d="M 10,60 h60" stroke="black" class="a"/>
  <path d="M 10,70 h60" stroke="black" class="a"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="100" width="100">
  <defs>
    <style>
      .a {marker-end: url(#arrowhead_end);}
    </style>
    <marker id="arrowhead_end" markerHeight="10" markerWidth="10" refX="6" refY="3">
      <path d="M 0,0 l 6,3 l -6,3" stroke="black"/>
    </marker>
  </defs>
  <path d="M 10,10 h50" stroke="black" marker-end="url(#arrowhead_end)"/>
  <path d="M 10,50 h50" stroke="black" marker-end="url(#arrowhead_end)"/>
  <path d="M 10,60 h60" stroke="black" class="a"/>
  <path d="M 10,70 h60" stroke="black" class="a"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
