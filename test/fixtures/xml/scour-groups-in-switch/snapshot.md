## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[97,110|112,157|111,112|157,158]" attr[161,172|174,202|173,174|202,203]" open[55,204|56,59] text[204,205] open[205,213|206,212] text[213,215] attr[230,248|250,295|249,250|295,296]" attr[297,298|300,301|299,300|301,302]" attr[303,304|306,307|305,306|307,308]" attr[309,314|316,317|315,316|317,318]" attr[319,325|327,328|326,327|328,329]" open[215,330|216,229] text[330,333] attr[347,357|359,368|358,359|368,369]" open[333,370|334,346] text[370,373] close[373,388|375,387] text[388,390] close[390,406|392,405] text[406,408] open[408,411|409,410] text[411,414] attr[420,425|427,430|426,427|430,431]" attr[432,438|440,443|439,440|443,444]" attr[445,449|451,456|450,451|456,457]" open[414,460|415,419|458,459]/ text[460,463] attr[471,473|475,478|474,475|478,479]" attr[480,482|484,487|483,484|487,488]" attr[489,490|492,494|491,492|494,495]" attr[496,500|502,508|501,502|508,509]" open[463,512|464,470|510,511]/ text[512,514] close[514,518|516,517] text[518,519] close[519,528|521,527] text[528,529] open[529,535|530,534] text[535,537] attr[551,553|555,563|554,555|563,564]" attr[565,569|571,576|570,571|576,577]" open[537,579|538,550|577,578]/ text[579,580] close[580,587|582,586] text[587,588] close[588,594|590,593] text[594,595] end=595
```

## parses: tree

```
Document[0,595]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,594] name="svg" name[56,59] content[204,588] startTag[55,204] endTag[588,594]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[97,158] name="xmlns:example" value="http://www.example.com/olfactory-feedback/0.1" name[97,110] value[112,157]
    attributes[2]: Attribute[161,203] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[161,172] value[174,202]
    childNodes[0]: Text[204,205] value="\n"
    childNodes[1]: Element[205,528] name="switch" name[206,212] content[213,519] startTag[205,213] endTag[519,528]
      childNodes[0]: Text[213,215] value="\n "
      childNodes[1]: Element[215,406] name="foreignObject" name[216,229] content[330,390] startTag[215,330] endTag[390,406]
        attributes[0]: Attribute[230,296] name="requiredExtensions" value="http://www.example.com/olfactory-feedback/0.1" name[230,248] value[250,295]
        attributes[1]: Attribute[297,302] name="x" value="0" name[297,298] value[300,301]
        attributes[2]: Attribute[303,308] name="y" value="0" name[303,304] value[306,307]
        attributes[3]: Attribute[309,318] name="width" value="1" name[309,314] value[316,317]
        attributes[4]: Attribute[319,329] name="height" value="1" name[319,325] value[327,328]
        childNodes[0]: Text[330,333] value="\n  "
        childNodes[1]: Element[333,388] name="example:odor" name[334,346] content[370,373] startTag[333,370] endTag[373,388]
          attributes: Attribute[347,369] name="xlink:href" value="#odor1423" name[347,357] value[359,368]
          childNodes: Text[370,373] value="\n  "
        childNodes[2]: Text[388,390] value="\n "
      childNodes[2]: Text[406,408] value="\n "
      childNodes[3]: Element[408,518] name="g" name[409,410] content[411,514] startTag[408,411] endTag[514,518]
        childNodes[0]: Text[411,414] value="\n  "
        childNodes[1]: Element[414,460] name="rect" selfClosing name[415,419] content[460,460] startTag[414,460]
          attributes[0]: Attribute[420,431] name="width" value="300" name[420,425] value[427,430]
          attributes[1]: Attribute[432,444] name="height" value="200" name[432,438] value[440,443]
          attributes[2]: Attribute[445,457] name="fill" value="green" name[445,449] value[451,456]
        childNodes[2]: Text[460,463] value="\n  "
        childNodes[3]: Element[463,512] name="circle" selfClosing name[464,470] content[512,512] startTag[463,512]
          attributes[0]: Attribute[471,479] name="cx" value="200" name[471,473] value[475,478]
          attributes[1]: Attribute[480,488] name="cy" value="100" name[480,482] value[484,487]
          attributes[2]: Attribute[489,495] name="r" value="50" name[489,490] value[492,494]
          attributes[3]: Attribute[496,509] name="fill" value="yellow" name[496,500] value[502,508]
        childNodes[4]: Text[512,514] value="\n "
      childNodes[4]: Text[518,519] value="\n"
    childNodes[2]: Text[528,529] value="\n"
    childNodes[3]: Element[529,587] name="defs" name[530,534] content[535,580] startTag[529,535] endTag[580,587]
      childNodes[0]: Text[535,537] value="\n "
      childNodes[1]: Element[537,579] name="example:odor" selfClosing name[538,550] content[579,579] startTag[537,579]
        attributes[0]: Attribute[551,564] name="id" value="odor1423" name[551,553] value[555,563]
        attributes[1]: Attribute[565,577] name="fill" value="grape" name[565,569] value[571,576]
      childNodes[2]: Text[579,580] value="\n"
    childNodes[4]: Text[587,588] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:example="http://www.example.com/olfactory-feedback/0.1"
  xmlns:xlink="http://www.w3.org/1999/xlink"
>
<switch>
 <foreignObject
  requiredExtensions="http://www.example.com/olfactory-feedback/0.1" x="0" y="0"
  width="1" height="1"
>
  <example:odor xlink:href="#odor1423">
  </example:odor>
 </foreignObject>
 <g>
  <rect width="300" height="200" fill="green"/>
  <circle cx="200" cy="100" r="50" fill="yellow"/>
 </g>
</switch>
<defs>
 <example:odor id="odor1423" fill="grape"/>
</defs>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:example="http://www.example.com/olfactory-feedback/0.1" xmlns:xlink="http://www.w3.org/1999/xlink">
<switch>
 <foreignObject requiredExtensions="http://www.example.com/olfactory-feedback/0.1" x="0" y="0" width="1" height="1">
  <example:odor xlink:href="#odor1423">
  </example:odor>
 </foreignObject>
 <g>
  <rect width="300" height="200" fill="green"/>
  <circle cx="200" cy="100" r="50" fill="yellow"/>
 </g>
</switch>
<defs>
 <example:odor id="odor1423" fill="grape"/>
</defs>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:example="http://www.example.com/olfactory-feedback/0.1" xmlns:xlink="http://www.w3.org/1999/xlink"><switch>
 <foreignObject height="1" requiredExtensions="http://www.example.com/olfactory-feedback/0.1" width="1" x="0" y="0">
  <example:odor xlink:href="#odor1423">
  </example:odor>
 </foreignObject>
 <g>
  <path fill="green" d="M0 0h300v200H0"/>
  <circle fill="yellow" cx="200" cy="100" r="50"/>
 </g>
</switch><defs><example:odor fill="grape" id="odor1423"/></defs></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:example="http://www.example.com/olfactory-feedback/0.1" xmlns:xlink="http://www.w3.org/1999/xlink">
<switch>
 <foreignObject requiredExtensions="http://www.example.com/olfactory-feedback/0.1" x="0" y="0" width="1" height="1">
  <example:odor xlink:href="#odor1423">
  </example:odor>
 </foreignObject>
 <g>
  <rect width="300" height="200" fill="green"/>
  <circle cx="200" cy="100" r="50" fill="yellow"/>
 </g>
</switch>
<defs>
 <example:odor id="odor1423" fill="grape"/>
</defs>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg"
  xmlns:example="http://www.example.com/olfactory-feedback/0.1"
  xmlns:xlink="http://www.w3.org/1999/xlink">
<switch>
 <foreignObject requiredExtensions="http://www.example.com/olfactory-feedback/0.1" x="0" y="0" width="1" height="1">
  <example:odor xlink:href="#odor1423">
  </example:odor>
 </foreignObject>
 <g>
  <rect width="300" height="200" fill="green" />
  <circle cx="200" cy="100" r="50" fill="yellow" />
 </g>
</switch>
<defs>
 <example:odor id="odor1423" fill="grape"/>
</defs>
</svg>

```
