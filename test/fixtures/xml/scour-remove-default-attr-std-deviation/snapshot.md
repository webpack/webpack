## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|109,137|108,109|137,138]" open[55,139|56,59] text[139,142] open[142,148|143,147] text[148,153] attr[161,163|165,171|164,165|171,172]" attr[173,184|186,203|185,186|203,204]" attr[205,206|208,210|207,208|210,211]" attr[212,213|215,217|214,215|217,218]" attr[219,224|226,230|225,226|230,231]" attr[232,238|240,244|239,240|244,245]" open[153,246|154,160] text[246,253] attr[269,281|283,286|282,283|286,287]" attr[288,289|291,293|290,291|293,294]" attr[295,296|298,300|297,298|300,301]" attr[302,304|306,308|305,306|308,309]" attr[310,312|314,316|313,314|316,317]" open[253,320|254,268|318,319]/ text[320,325] close[325,334|327,333] text[334,337] close[337,344|339,343] text[344,347] comment[347,425|351,422|347,351]<!-- text[425,428] attr[435,437|439,442|438,439|442,443]" attr[444,445|447,449|446,447|449,450]" attr[451,452|454,456|453,454|456,457]" attr[458,463|465,468|464,465|468,469]" attr[470,476|478,480|477,478|480,481]" attr[482,492|494,504|493,494|504,505]" attr[515,521|523,535|522,523|535,536]" open[428,538|429,434|536,537]/ text[538,539] close[539,545|541,544] text[545,546] end=546
```

## parses: tree

```
Document[0,546]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,545] name="svg" name[56,59] content[139,539] startTag[55,139] endTag[539,545]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,138] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[109,137]
    childNodes[0]: Text[139,142] value="\n  "
    childNodes[1]: Element[142,344] name="defs" name[143,147] content[148,337] startTag[142,148] endTag[337,344]
      childNodes[0]: Text[148,153] value="\n    "
      childNodes[1]: Element[153,334] name="filter" name[154,160] content[246,325] startTag[153,246] endTag[325,334]
        attributes[0]: Attribute[161,172] name="id" value="filter" name[161,163] value[165,171]
        attributes[1]: Attribute[173,204] name="filterUnits" value="objectBoundingBox" name[173,184] value[186,203]
        attributes[2]: Attribute[205,211] name="x" value="0%" name[205,206] value[208,210]
        attributes[3]: Attribute[212,218] name="y" value="0%" name[212,213] value[215,217]
        attributes[4]: Attribute[219,231] name="width" value="100%" name[219,224] value[226,230]
        attributes[5]: Attribute[232,245] name="height" value="100%" name[232,238] value[240,244]
        childNodes[0]: Text[246,253] value="\n      "
        childNodes[1]: Element[253,320] name="feGaussianBlur" selfClosing name[254,268] content[320,320] startTag[253,320]
          attributes[0]: Attribute[269,287] name="stdDeviation" value="0 0" name[269,281] value[283,286]
          attributes[1]: Attribute[288,294] name="x" value="10" name[288,289] value[291,293]
          attributes[2]: Attribute[295,301] name="y" value="10" name[295,296] value[298,300]
          attributes[3]: Attribute[302,309] name="dx" value="20" name[302,304] value[306,308]
          attributes[4]: Attribute[310,317] name="dy" value="20" name[310,312] value[314,316]
        childNodes[2]: Text[320,325] value="\n    "
      childNodes[2]: Text[334,337] value="\n  "
    childNodes[2]: Text[344,347] value="\n  "
    childNodes[3]: Comment[347,425] value=" Use the filter (otherwise, scour discards it before it trips over it) "
    childNodes[4]: Text[425,428] value="\n  "
    childNodes[5]: Element[428,538] name="image" selfClosing name[429,434] content[538,538] startTag[428,538]
      attributes[0]: Attribute[435,443] name="id" value="png" name[435,437] value[439,442]
      attributes[1]: Attribute[444,450] name="x" value="10" name[444,445] value[447,449]
      attributes[2]: Attribute[451,457] name="y" value="30" name[451,452] value[454,456]
      attributes[3]: Attribute[458,469] name="width" value="150" name[458,463] value[465,468]
      attributes[4]: Attribute[470,481] name="height" value="50" name[470,476] value[478,480]
      attributes[5]: Attribute[482,505] name="xlink:href" value="raster.png" name[482,492] value[494,504]
      attributes[6]: Attribute[515,536] name="filter" value="url(#filter)" name[515,521] value[523,535]
    childNodes[6]: Text[538,539] value="\n"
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
      <feGaussianBlur stdDeviation="0 0" x="10" y="10" dx="20" dy="20"/>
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
      <feGaussianBlur stdDeviation="0 0" x="10" y="10" dx="20" dy="20"/>
    </filter>
  </defs>
  
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png" filter="url(#filter)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><filter x="0%" y="0%" height="100%" id="filter" width="100%" filterUnits="objectBoundingBox"><feGaussianBlur x="10" y="10" dx="20" dy="20" stdDeviation="0 0"/></filter><image x="10" y="30" height="50" id="png" width="150" filter="url(#filter)" xlink:href="raster.png"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <filter id="filter" filterUnits="objectBoundingBox" x="0%" y="0%" width="100%" height="100%">
      <feGaussianBlur stdDeviation="0 0" x="10" y="10" dx="20" dy="20"/>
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
      <feGaussianBlur stdDeviation="0 0" x="10" y="10" dx="20" dy="20" />
    </filter>
  </defs>
  <!-- Use the filter (otherwise, scour discards it before it trips over it) -->
  <image id="png" x="10" y="30" width="150" height="50" xlink:href="raster.png"
         filter="url(#filter)"/>
</svg>

```
