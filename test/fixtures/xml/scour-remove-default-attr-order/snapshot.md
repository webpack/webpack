## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|109,137|108,109|137,138]" open[55,139|56,59] text[139,142] open[142,148|143,147] text[148,153] attr[161,163|165,171|164,165|171,172]" attr[173,184|186,203|185,186|203,204]" attr[205,206|208,210|207,208|210,211]" attr[212,213|215,217|214,215|217,218]" attr[219,224|226,230|225,226|230,231]" attr[232,238|240,244|239,240|244,245]" open[153,246|154,160] text[246,253] attr[271,276|278,281|277,278|281,282]" attr[283,295|297,317|296,297|317,318]" attr[319,335|337,340|336,337|340,341]" attr[342,350|352,356|351,352|356,357]" open[253,359|254,270|357,358]/ text[359,364] close[364,373|366,372] text[373,376] close[376,383|378,382] text[383,386] comment[386,464|390,461|386,390]<!-- text[464,467] attr[474,476|478,481|477,478|481,482]" attr[483,484|486,488|485,486|488,489]" attr[490,491|493,495|492,493|495,496]" attr[497,502|504,507|503,504|507,508]" attr[509,515|517,519|516,517|519,520]" attr[521,531|533,543|532,533|543,544]" attr[554,560|562,574|561,562|574,575]" open[467,577|468,473|575,576]/ text[577,578] close[578,584|580,583] text[584,585] end=585
```

## parses: tree

```
Document[0,585]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,584] name="svg" name[56,59] content[139,578] startTag[55,139] endTag[578,584]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,138] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[109,137]
    childNodes[0]: Text[139,142] value="\n  "
    childNodes[1]: Element[142,383] name="defs" name[143,147] content[148,376] startTag[142,148] endTag[376,383]
      childNodes[0]: Text[148,153] value="\n    "
      childNodes[1]: Element[153,373] name="filter" name[154,160] content[246,364] startTag[153,246] endTag[364,373]
        attributes[0]: Attribute[161,172] name="id" value="filter" name[161,163] value[165,171]
        attributes[1]: Attribute[173,204] name="filterUnits" value="objectBoundingBox" name[173,184] value[186,203]
        attributes[2]: Attribute[205,211] name="x" value="0%" name[205,206] value[208,210]
        attributes[3]: Attribute[212,218] name="y" value="0%" name[212,213] value[215,217]
        attributes[4]: Attribute[219,231] name="width" value="100%" name[219,224] value[226,230]
        attributes[5]: Attribute[232,245] name="height" value="100%" name[232,238] value[240,244]
        childNodes[0]: Text[246,253] value="\n      "
        childNodes[1]: Element[253,359] name="feConvolveMatrix" selfClosing name[254,270] content[359,359] startTag[253,359]
          attributes[0]: Attribute[271,282] name="order" value="3 1" name[271,276] value[278,281]
          attributes[1]: Attribute[283,318] name="kernelMatrix" value="0.3333 0.3333 0.3333" name[283,295] value[297,317]
          attributes[2]: Attribute[319,341] name="kernelUnitLength" value="3 1" name[319,335] value[337,340]
          attributes[3]: Attribute[342,357] name="edgeMode" value="none" name[342,350] value[352,356]
        childNodes[2]: Text[359,364] value="\n    "
      childNodes[2]: Text[373,376] value="\n  "
    childNodes[2]: Text[383,386] value="\n  "
    childNodes[3]: Comment[386,464] value=" Use the filter (otherwise, scour discards it before it trips over it) "
    childNodes[4]: Text[464,467] value="\n  "
    childNodes[5]: Element[467,577] name="image" selfClosing name[468,473] content[577,577] startTag[467,577]
      attributes[0]: Attribute[474,482] name="id" value="png" name[474,476] value[478,481]
      attributes[1]: Attribute[483,489] name="x" value="10" name[483,484] value[486,488]
      attributes[2]: Attribute[490,496] name="y" value="30" name[490,491] value[493,495]
      attributes[3]: Attribute[497,508] name="width" value="150" name[497,502] value[504,507]
      attributes[4]: Attribute[509,520] name="height" value="50" name[509,515] value[517,519]
      attributes[5]: Attribute[521,544] name="xlink:href" value="raster.png" name[521,531] value[533,543]
      attributes[6]: Attribute[554,575] name="filter" value="url(#filter)" name[554,560] value[562,574]
    childNodes[6]: Text[577,578] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink"
>
  <defs>
    <filter
  id="filter" filterUnits="objectBoundingBox" x="0%" y="0%" width="100%"
  height="100%"
>
      <feConvolveMatrix
  order="3 1" kernelMatrix="0.3333 0.3333 0.3333" kernelUnitLength="3 1"
  edgeMode="none"
/>
    </filter>
  </defs>
  <!-- Use the filter (otherwise, scour discards it before it trips over it) -->
  <image
  id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"
  filter="url(#filter)"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <filter id="filter" filterUnits="objectBoundingBox" x="0%" y="0%" width="100%" height="100%">
      <feConvolveMatrix order="3 1" kernelMatrix="0.3333 0.3333 0.3333" kernelUnitLength="3 1" edgeMode="none"/>
    </filter>
  </defs>
  
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png" filter="url(#filter)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><filter height="100%" id="filter" width="100%" x="0%" y="0%" filterUnits="objectBoundingBox"><feConvolveMatrix edgeMode="none" kernelMatrix=".3333 .3333 .3333" kernelUnitLength="3 1" order="3 1"/></filter><image height="50" id="png" width="150" x="10" y="30" filter="url(#filter)" xlink:href="raster.png"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <filter id="filter" filterUnits="objectBoundingBox" x="0%" y="0%" width="100%" height="100%">
      <feConvolveMatrix order="3 1" kernelMatrix="0.3333 0.3333 0.3333" kernelUnitLength="3 1" edgeMode="none"/>
    </filter>
  </defs>
  
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png" filter="url(#filter)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink= "http://www.w3.org/1999/xlink">
  <defs>
    <filter id="filter" filterUnits="objectBoundingBox" x="0%" y="0%" width="100%" height="100%">
      <feConvolveMatrix order="3 1" kernelMatrix="0.3333 0.3333 0.3333" kernelUnitLength="3 1" edgeMode="none"/>
    </filter>
  </defs>
  <!-- Use the filter (otherwise, scour discards it before it trips over it) -->
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"
         filter="url(#filter)"/>
</svg>

```
