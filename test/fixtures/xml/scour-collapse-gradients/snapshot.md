## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,139] open[139,145|140,144] text[145,148] attr[164,166|168,173|167,168|173,174]" attr[175,177|179,180|178,179|180,181]" attr[182,184|186,187|185,186|187,188]" attr[189,191|193,194|192,193|194,195]" attr[196,198|200,201|199,200|201,202]" attr[203,216|218,232|217,218|232,233]" attr[234,246|248,255|247,248|255,256]" attr[257,274|276,295|275,276|295,296]" open[148,297|149,163] text[297,302] attr[308,314|316,317|315,316|317,318]" attr[319,329|331,335|330,331|335,336]" open[302,339|303,307|337,338]/ text[339,344] attr[350,356|358,359|357,358|359,360]" attr[361,371|373,379|372,373|379,380]" open[344,383|345,349|381,382]/ text[383,386] close[386,403|388,402] text[403,406] attr[422,424|426,431|425,426|431,432]" attr[433,443|445,451|444,445|451,452]" attr[453,455|457,460|456,457|460,461]" attr[462,464|466,469|465,466|469,470]" attr[471,472|474,476|473,474|476,477]" open[406,479|407,421|477,478]/ text[479,480] close[480,487|482,486] text[487,488] attr[494,498|500,511|499,500|511,512]" attr[513,518|520,523|519,520|523,524]" attr[525,531|533,536|532,533|536,537]" open[488,539|489,493|537,538]/ text[539,540] close[540,546|542,545] text[546,547] end=547
```

## parses: tree

```
Document[0,547]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,546] name="svg" name[56,59] content[138,540] startTag[55,138] endTag[540,546]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,139] value="\n"
    childNodes[1]: Element[139,487] name="defs" name[140,144] content[145,480] startTag[139,145] endTag[480,487]
      childNodes[0]: Text[145,148] value="\n  "
      childNodes[1]: Element[148,403] name="linearGradient" name[149,163] content[297,386] startTag[148,297] endTag[386,403]
        attributes[0]: Attribute[164,174] name="id" value="grad1" name[164,166] value[168,173]
        attributes[1]: Attribute[175,181] name="x1" value="0" name[175,177] value[179,180]
        attributes[2]: Attribute[182,188] name="y1" value="0" name[182,184] value[186,187]
        attributes[3]: Attribute[189,195] name="x2" value="1" name[189,191] value[193,194]
        attributes[4]: Attribute[196,202] name="y2" value="0" name[196,198] value[200,201]
        attributes[5]: Attribute[203,233] name="gradientUnits" value="userSpaceOnUse" name[203,216] value[218,232]
        attributes[6]: Attribute[234,256] name="spreadMethod" value="reflect" name[234,246] value[248,255]
        attributes[7]: Attribute[257,296] name="gradientTransform" value="matrix(1,2,3,4,5,6)" name[257,274] value[276,295]
        childNodes[0]: Text[297,302] value="\n    "
        childNodes[1]: Element[302,339] name="stop" selfClosing name[303,307] content[339,339] startTag[302,339]
          attributes[0]: Attribute[308,318] name="offset" value="0" name[308,314] value[316,317]
          attributes[1]: Attribute[319,336] name="stop-color" value="blue" name[319,329] value[331,335]
        childNodes[2]: Text[339,344] value="\n    "
        childNodes[3]: Element[344,383] name="stop" selfClosing name[345,349] content[383,383] startTag[344,383]
          attributes[0]: Attribute[350,360] name="offset" value="1" name[350,356] value[358,359]
          attributes[1]: Attribute[361,380] name="stop-color" value="yellow" name[361,371] value[373,379]
        childNodes[4]: Text[383,386] value="\n  "
      childNodes[2]: Text[403,406] value="\n  "
      childNodes[3]: Element[406,479] name="radialGradient" selfClosing name[407,421] content[479,479] startTag[406,479]
        attributes[0]: Attribute[422,432] name="id" value="grad2" name[422,424] value[426,431]
        attributes[1]: Attribute[433,452] name="xlink:href" value="#grad1" name[433,443] value[445,451]
        attributes[2]: Attribute[453,461] name="cx" value="100" name[453,455] value[457,460]
        attributes[3]: Attribute[462,470] name="cy" value="100" name[462,464] value[466,469]
        attributes[4]: Attribute[471,477] name="r" value="70" name[471,472] value[474,476]
      childNodes[4]: Text[479,480] value="\n"
    childNodes[2]: Text[487,488] value="\n"
    childNodes[3]: Element[488,539] name="rect" selfClosing name[489,493] content[539,539] startTag[488,539]
      attributes[0]: Attribute[494,512] name="fill" value="url(#grad2)" name[494,498] value[500,511]
      attributes[1]: Attribute[513,524] name="width" value="200" name[513,518] value[520,523]
      attributes[2]: Attribute[525,537] name="height" value="200" name[525,531] value[533,536]
    childNodes[4]: Text[539,540] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
<defs>
  <linearGradient
  id="grad1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse"
  spreadMethod="reflect" gradientTransform="matrix(1,2,3,4,5,6)"
>
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#grad2)" width="200" height="200"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect" gradientTransform="matrix(1,2,3,4,5,6)">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#grad2)" width="200" height="200"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><linearGradient id="grad1" gradientTransform="matrix(1,2,3,4,5,6)" gradientUnits="userSpaceOnUse" spreadMethod="reflect" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="blue"/><stop offset="1" stop-color="yellow"/></linearGradient><radialGradient id="grad2" cx="100" cy="100" r="70" xlink:href="#grad1"/><path d="M0 0h200v200H0z" fill="url(#grad2)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect" gradientTransform="matrix(1,2,3,4,5,6)">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#grad2)" width="200" height="200"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect" gradientTransform="matrix(1,2,3,4,5,6)">
    <stop offset="0" stop-color="blue" />
    <stop offset="1" stop-color="yellow" />
  </linearGradient>
  <radialGradient id="grad2" xlink:href="#grad1" cx="100" cy="100" r="70"/>
</defs>
<rect fill="url(#grad2)" width="200" height="200"/>
</svg>

```
