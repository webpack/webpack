## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" open[0,83|1,4] text[83,86] attr[89,91|93,94|92,93|94,95]" open[86,96|87,88] text[96,101] attr[107,112|114,117|113,114|117,118]" attr[119,125|127,130|126,127|130,131]" attr[132,136|138,142|137,138|142,143]" open[101,145|102,106|143,144]/ text[145,150] attr[156,161|163,166|162,163|166,167]" attr[168,174|176,179|175,176|179,180]" attr[181,185|187,191|186,187|191,192]" open[150,194|151,155|192,193]/ text[194,199] attr[205,210|212,215|211,212|215,216]" attr[217,223|225,228|224,225|228,229]" attr[230,234|236,240|235,236|240,241]" open[199,243|200,204|241,242]/ text[243,248] attr[256,258|260,261|259,260|261,262]" attr[263,264|266,268|265,266|268,269]" attr[270,274|276,280|275,276|280,281]" open[248,283|249,255|281,282]/ text[283,286] close[286,290|288,289] text[290,293] attr[298,308|310,312|309,310|312,313]" open[293,316|294,297|314,315]/ text[316,317] close[317,323|319,322] text[323,324] end=324
```

## parses: tree

```
Document[0,324]
  childNodes: Element[0,323] name="svg" name[1,4] content[83,317] startTag[0,83] endTag[317,323]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    childNodes[0]: Text[83,86] value="\n  "
    childNodes[1]: Element[86,290] name="g" name[87,88] content[96,286] startTag[86,96] endTag[286,290]
      attributes: Attribute[89,95] name="id" value="g" name[89,91] value[93,94]
      childNodes[0]: Text[96,101] value="\n    "
      childNodes[1]: Element[101,145] name="rect" selfClosing name[102,106] content[145,145] startTag[101,145]
        attributes[0]: Attribute[107,118] name="width" value="200" name[107,112] value[114,117]
        attributes[1]: Attribute[119,131] name="height" value="100" name[119,125] value[127,130]
        attributes[2]: Attribute[132,143] name="fill" value="#0f0" name[132,136] value[138,142]
      childNodes[2]: Text[145,150] value="\n    "
      childNodes[3]: Element[150,194] name="rect" selfClosing name[151,155] content[194,194] startTag[150,194]
        attributes[0]: Attribute[156,167] name="width" value="200" name[156,161] value[163,166]
        attributes[1]: Attribute[168,180] name="height" value="100" name[168,174] value[176,179]
        attributes[2]: Attribute[181,192] name="fill" value="#0f0" name[181,185] value[187,191]
      childNodes[4]: Text[194,199] value="\n    "
      childNodes[5]: Element[199,243] name="rect" selfClosing name[200,204] content[243,243] startTag[199,243]
        attributes[0]: Attribute[205,216] name="width" value="200" name[205,210] value[212,215]
        attributes[1]: Attribute[217,229] name="height" value="100" name[217,223] value[225,228]
        attributes[2]: Attribute[230,241] name="fill" value="#0f0" name[230,234] value[236,240]
      childNodes[6]: Text[243,248] value="\n    "
      childNodes[7]: Element[248,283] name="circle" selfClosing name[249,255] content[283,283] startTag[248,283]
        attributes[0]: Attribute[256,262] name="id" value="e" name[256,258] value[260,261]
        attributes[1]: Attribute[263,269] name="r" value="20" name[263,264] value[266,268]
        attributes[2]: Attribute[270,281] name="fill" value="#0f0" name[270,274] value[276,280]
      childNodes[8]: Text[283,286] value="\n  "
    childNodes[2]: Text[290,293] value="\n  "
    childNodes[3]: Element[293,316] name="use" selfClosing name[294,297] content[316,316] startTag[293,316]
      attributes: Attribute[298,313] name="xlink:href" value="#e" name[298,308] value[310,312]
    childNodes[4]: Text[316,317] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
  <g id="g">
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <circle id="e" r="20" fill="#0f0"/>
  </g>
  <use xlink:href="#e"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <g id="g">
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <circle id="e" r="20" fill="#0f0"/>
  </g>
  <use xlink:href="#e"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="g"><path fill="#0f0" d="M0 0h200v100H0z"/><path fill="#0f0" d="M0 0h200v100H0z"/><path fill="#0f0" d="M0 0h200v100H0z"/><circle fill="#0f0" id="e" r="20"/></g><use xlink:href="#e"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <g id="g">
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <circle id="e" r="20" fill="#0f0"/>
  </g>
  <use xlink:href="#e"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <g id="g">
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <rect width="200" height="100" fill="#0f0"/>
    <circle id="e" r="20" fill="#0f0"/>
  </g>
  <use xlink:href="#e" />
</svg>

```
