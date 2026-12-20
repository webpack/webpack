## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[97,110|112,157|111,112|157,158]" attr[161,172|174,202|173,174|202,203]" open[55,204|56,59] text[204,205] open[205,213|206,212] text[213,215] attr[230,248|250,295|249,250|295,296]" attr[297,298|300,301|299,300|301,302]" attr[303,304|306,307|305,306|307,308]" attr[309,314|316,317|315,316|317,318]" attr[319,325|327,328|326,327|328,329]" open[215,330|216,229] text[330,333] attr[347,357|359,368|358,359|368,369]" open[333,370|334,346] text[370,373] close[373,388|375,387] text[388,390] close[390,406|392,405] text[406,408] attr[411,413|415,423|414,415|423,424]" open[408,425|409,410] text[425,428] attr[434,439|441,444|440,441|444,445]" attr[446,452|454,457|453,454|457,458]" attr[459,463|465,470|464,465|470,471]" open[428,474|429,433|472,473]/ text[474,477] attr[485,487|489,492|488,489|492,493]" attr[494,496|498,501|497,498|501,502]" attr[503,504|506,508|505,506|508,509]" attr[510,514|516,522|515,516|522,523]" open[477,526|478,484|524,525]/ text[526,528] close[528,532|530,531] text[532,533] close[533,542|535,541] text[542,543] open[543,549|544,548] text[549,551] attr[565,567|569,577|568,569|577,578]" attr[579,583|585,590|584,585|590,591]" open[551,593|552,564|591,592]/ text[593,594] close[594,601|596,600] text[601,602] close[602,608|604,607] text[608,609] end=609
```

## parses: tree

```
Document[0,609]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,608] name="svg" name[56,59] content[204,602] startTag[55,204] endTag[602,608]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[97,158] name="xmlns:example" value="http://www.example.com/olfactory-feedback/0.1" name[97,110] value[112,157]
    attributes[2]: Attribute[161,203] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[161,172] value[174,202]
    childNodes[0]: Text[204,205] value="\n"
    childNodes[1]: Element[205,542] name="switch" name[206,212] content[213,533] startTag[205,213] endTag[533,542]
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
      childNodes[3]: Element[408,532] name="g" name[409,410] content[425,528] startTag[408,425] endTag[528,532]
        attributes: Attribute[411,424] name="id" value="dsfargeg" name[411,413] value[415,423]
        childNodes[0]: Text[425,428] value="\n  "
        childNodes[1]: Element[428,474] name="rect" selfClosing name[429,433] content[474,474] startTag[428,474]
          attributes[0]: Attribute[434,445] name="width" value="300" name[434,439] value[441,444]
          attributes[1]: Attribute[446,458] name="height" value="200" name[446,452] value[454,457]
          attributes[2]: Attribute[459,471] name="fill" value="green" name[459,463] value[465,470]
        childNodes[2]: Text[474,477] value="\n  "
        childNodes[3]: Element[477,526] name="circle" selfClosing name[478,484] content[526,526] startTag[477,526]
          attributes[0]: Attribute[485,493] name="cx" value="200" name[485,487] value[489,492]
          attributes[1]: Attribute[494,502] name="cy" value="100" name[494,496] value[498,501]
          attributes[2]: Attribute[503,509] name="r" value="50" name[503,504] value[506,508]
          attributes[3]: Attribute[510,523] name="fill" value="yellow" name[510,514] value[516,522]
        childNodes[4]: Text[526,528] value="\n "
      childNodes[4]: Text[532,533] value="\n"
    childNodes[2]: Text[542,543] value="\n"
    childNodes[3]: Element[543,601] name="defs" name[544,548] content[549,594] startTag[543,549] endTag[594,601]
      childNodes[0]: Text[549,551] value="\n "
      childNodes[1]: Element[551,593] name="example:odor" selfClosing name[552,564] content[593,593] startTag[551,593]
        attributes[0]: Attribute[565,578] name="id" value="odor1423" name[565,567] value[569,577]
        attributes[1]: Attribute[579,591] name="fill" value="grape" name[579,583] value[585,590]
      childNodes[2]: Text[593,594] value="\n"
    childNodes[4]: Text[601,602] value="\n"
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
 <g id="dsfargeg">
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
 <g id="dsfargeg">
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
 <g id="dsfargeg">
  <path fill="green" d="M0 0h300v200H0z"/>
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
 <g id="dsfargeg">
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
 <g id="dsfargeg">
  <rect width="300" height="200" fill="green" />
  <circle cx="200" cy="100" r="50" fill="yellow" />
 </g>
</switch>
<defs>
 <example:odor id="odor1423" fill="grape"/>
</defs>
</svg>

```
