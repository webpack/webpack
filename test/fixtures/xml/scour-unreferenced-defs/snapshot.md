## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,141] open[141,147|142,146] text[147,152] attr[168,170|172,186|171,172|186,187]" open[152,188|153,167] text[188,195] attr[201,207|209,210|208,209|210,211]" open[195,213|196,200|211,212]/ text[213,220] attr[226,232|234,235|233,234|235,236]" attr[237,247|249,253|248,249|253,254]" open[220,256|221,225|254,255]/ text[256,261] close[261,278|263,277] text[278,283] attr[299,301|303,317|302,303|317,318]" open[283,319|284,298] text[319,326] attr[332,338|340,341|339,340|341,342]" open[326,344|327,331|342,343]/ text[344,351] attr[357,363|365,366|364,365|366,367]" attr[368,378|380,384|379,380|384,385]" open[351,387|352,356|385,386]/ text[387,392] close[392,409|394,408] text[409,414] attr[423,425|427,434|426,427|434,435]" open[414,436|415,422] text[436,443] attr[452,456|458,462|457,458|462,463]" attr[464,470|472,527|471,472|527,528]" open[443,530|444,451|528,529]/ text[530,535] close[535,545|537,544] text[545,550] attr[556,558|560,564|559,560|564,565]" attr[566,571|573,575|572,573|575,576]" attr[577,583|585,587|584,585|587,588]" open[550,590|551,555|588,589]/ text[590,595] attr[603,605|607,613|606,607|613,614]" attr[615,620|622,625|621,622|625,626]" attr[627,633|635,638|634,635|638,639]" open[595,641|596,602|639,640]/ text[641,644] close[644,651|646,650] text[651,654] attr[659,660|662,664|661,662|664,665]" attr[666,667|669,671|668,669|671,672]" attr[673,683|685,690|684,685|690,691]" attr[692,696|698,718|697,698|718,719]" open[654,721|655,658|719,720]/ text[721,722] close[722,728|724,727] text[728,729] end=729
```

## parses: tree

```
Document[0,729]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,728] name="svg" name[56,59] content[138,722] startTag[55,138] endTag[722,728]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,141] value="\n  "
    childNodes[1]: Element[141,651] name="defs" name[142,146] content[147,644] startTag[141,147] endTag[644,651]
      childNodes[0]: Text[147,152] value="\n    "
      childNodes[1]: Element[152,278] name="linearGradient" name[153,167] content[188,261] startTag[152,188] endTag[261,278]
        attributes: Attribute[168,187] name="id" value="linearGradient" name[168,170] value[172,186]
        childNodes[0]: Text[188,195] value="\n      "
        childNodes[1]: Element[195,213] name="stop" selfClosing name[196,200] content[213,213] startTag[195,213]
          attributes: Attribute[201,211] name="offset" value="0" name[201,207] value[209,210]
        childNodes[2]: Text[213,220] value="\n      "
        childNodes[3]: Element[220,256] name="stop" selfClosing name[221,225] content[256,256] startTag[220,256]
          attributes[0]: Attribute[226,236] name="offset" value="1" name[226,232] value[234,235]
          attributes[1]: Attribute[237,254] name="stop-color" value="blue" name[237,247] value[249,253]
        childNodes[4]: Text[256,261] value="\n    "
      childNodes[2]: Text[278,283] value="\n    "
      childNodes[3]: Element[283,409] name="radialGradient" name[284,298] content[319,392] startTag[283,319] endTag[392,409]
        attributes: Attribute[299,318] name="id" value="radialGradient" name[299,301] value[303,317]
        childNodes[0]: Text[319,326] value="\n      "
        childNodes[1]: Element[326,344] name="stop" selfClosing name[327,331] content[344,344] startTag[326,344]
          attributes: Attribute[332,342] name="offset" value="0" name[332,338] value[340,341]
        childNodes[2]: Text[344,351] value="\n      "
        childNodes[3]: Element[351,387] name="stop" selfClosing name[352,356] content[387,387] startTag[351,387]
          attributes[0]: Attribute[357,367] name="offset" value="1" name[357,363] value[365,366]
          attributes[1]: Attribute[368,385] name="stop-color" value="blue" name[368,378] value[380,384]
        childNodes[4]: Text[387,392] value="\n    "
      childNodes[4]: Text[409,414] value="\n    "
      childNodes[5]: Element[414,545] name="pattern" name[415,422] content[436,535] startTag[414,436] endTag[535,545]
        attributes: Attribute[423,435] name="id" value="pattern" name[423,425] value[427,434]
        childNodes[0]: Text[436,443] value="\n      "
        childNodes[1]: Element[443,530] name="polygon" selfClosing name[444,451] content[530,530] startTag[443,530]
          attributes[0]: Attribute[452,463] name="fill" value="none" name[452,456] value[458,462]
          attributes[1]: Attribute[464,528] name="points" value="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896" name[464,470] value[472,527]
        childNodes[2]: Text[530,535] value="\n    "
      childNodes[6]: Text[545,550] value="\n    "
      childNodes[7]: Element[550,590] name="rect" selfClosing name[551,555] content[590,590] startTag[550,590]
        attributes[0]: Attribute[556,565] name="id" value="rect" name[556,558] value[560,564]
        attributes[1]: Attribute[566,576] name="width" value="50" name[566,571] value[573,575]
        attributes[2]: Attribute[577,588] name="height" value="50" name[577,583] value[585,587]
      childNodes[8]: Text[590,595] value="\n    "
      childNodes[9]: Element[595,641] name="circle" selfClosing name[596,602] content[641,641] startTag[595,641]
        attributes[0]: Attribute[603,614] name="id" value="circle" name[603,605] value[607,613]
        attributes[1]: Attribute[615,626] name="width" value="100" name[615,620] value[622,625]
        attributes[2]: Attribute[627,639] name="height" value="100" name[627,633] value[635,638]
      childNodes[10]: Text[641,644] value="\n  "
    childNodes[2]: Text[651,654] value="\n  "
    childNodes[3]: Element[654,721] name="use" selfClosing name[655,658] content[721,721] startTag[654,721]
      attributes[0]: Attribute[659,665] name="x" value="10" name[659,660] value[662,664]
      attributes[1]: Attribute[666,672] name="y" value="10" name[666,667] value[669,671]
      attributes[2]: Attribute[673,691] name="xlink:href" value="#rect" name[673,683] value[685,690]
      attributes[3]: Attribute[692,719] name="fill" value="url(#linearGradient)" name[692,696] value[698,718]
    childNodes[4]: Text[721,722] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <defs>
    <linearGradient id="linearGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
    <radialGradient id="radialGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </radialGradient>
    <pattern id="pattern">
      <polygon
  fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"
/>
    </pattern>
    <rect id="rect" width="50" height="50"/>
    <circle id="circle" width="100" height="100"/>
  </defs>
  <use x="10" y="10" xlink:href="#rect" fill="url(#linearGradient)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="linearGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
    <radialGradient id="radialGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </radialGradient>
    <pattern id="pattern">
      <polygon fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"/>
    </pattern>
    <rect id="rect" width="50" height="50"/>
    <circle id="circle" width="100" height="100"/>
  </defs>
  <use x="10" y="10" xlink:href="#rect" fill="url(#linearGradient)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><linearGradient id="linearGradient"><stop offset="0"/><stop offset="1" stop-color="blue"/></linearGradient><pattern id="pattern"><path d="M71.125-1.896h-69V-70.896h69z" fill="none"/></pattern><radialGradient id="radialGradient"><stop offset="0"/><stop offset="1" stop-color="blue"/></radialGradient><path id="rect" d="M0 0H50V50H0z"/><circle id="circle" height="100" width="100"/></defs><use fill="url(#linearGradient)" x="10" xlink:href="#rect" y="10"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="linearGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
    <radialGradient id="radialGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </radialGradient>
    <pattern id="pattern">
      <polygon fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"/>
    </pattern>
    <rect id="rect" width="50" height="50"/>
    <circle id="circle" width="100" height="100"/>
  </defs>
  <use x="10" y="10" xlink:href="#rect" fill="url(#linearGradient)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="linearGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </linearGradient>
    <radialGradient id="radialGradient">
      <stop offset="0"/>
      <stop offset="1" stop-color="blue"/>
    </radialGradient>
    <pattern id="pattern">
      <polygon fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"/>
    </pattern>
    <rect id="rect" width="50" height="50"/>
    <circle id="circle" width="100" height="100"/>
  </defs>
  <use x="10" y="10" xlink:href="#rect" fill="url(#linearGradient)"/>
</svg>

```
