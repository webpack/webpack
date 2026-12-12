## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,102|104,107|103,104|107,108]" open[55,109|56,59] text[109,110] open[110,116|111,115] text[116,119] attr[135,137|139,141|138,139|141,142]" attr[143,145|147,148|146,147|148,149]" attr[150,152|154,155|153,154|155,156]" attr[157,159|161,162|160,161|162,163]" attr[164,166|168,169|167,168|169,170]" open[119,171|120,134] text[171,176] attr[182,188|190,193|189,190|193,194]" attr[195,205|207,226|206,207|226,227]" open[176,230|177,181|228,229]/ text[230,233] close[233,250|235,249] text[250,253] attr[265,267|269,271|268,269|271,272]" attr[273,284|286,306|285,286|306,307]" open[253,309|254,264|307,308]/ text[309,310] close[310,317|312,316] text[317,320] attr[326,328|330,334|329,330|334,335]" attr[336,341|343,346|342,343|346,347]" attr[348,354|356,359|355,356|359,360]" attr[361,365|367,380|366,367|380,381]" attr[382,388|390,398|389,390|398,399]" open[320,402|321,325|400,401]/ text[402,405] attr[413,415|417,423|416,417|423,424]" attr[425,427|429,432|428,429|432,433]" attr[434,436|438,441|437,438|441,442]" attr[443,444|446,448|445,446|448,449]" attr[450,454|456,464|455,456|464,465]" attr[466,472|474,482|473,474|482,483]" open[405,486|406,412|484,485]/ text[486,489] attr[498,500|502,509|501,502|509,510]" attr[511,513|515,518|514,515|518,519]" attr[520,522|524,527|523,524|527,528]" attr[529,531|533,535|532,533|535,536]" attr[537,539|541,543|540,541|543,544]" attr[545,550|552,564|551,552|564,565]" attr[566,570|572,577|571,572|577,578]" open[489,581|490,497|579,580]/ text[581,582] close[582,588|584,587] text[588,589] end=589
```

## parses: tree

```
Document[0,589]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,588] name="svg" name[56,59] content[109,582] startTag[55,109] endTag[582,588]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,108] name="version" value="1.1" name[95,102] value[104,107]
    childNodes[0]: Text[109,110] value="\n"
    childNodes[1]: Element[110,317] name="defs" name[111,115] content[116,310] startTag[110,116] endTag[310,317]
      childNodes[0]: Text[116,119] value="\n  "
      childNodes[1]: Element[119,250] name="linearGradient" name[120,134] content[171,233] startTag[119,171] endTag[233,250]
        attributes[0]: Attribute[135,142] name="id" value="g1" name[135,137] value[139,141]
        attributes[1]: Attribute[143,149] name="x1" value="0" name[143,145] value[147,148]
        attributes[2]: Attribute[150,156] name="y1" value="0" name[150,152] value[154,155]
        attributes[3]: Attribute[157,163] name="x2" value="1" name[157,159] value[161,162]
        attributes[4]: Attribute[164,170] name="y2" value="0" name[164,166] value[168,169]
        childNodes[0]: Text[171,176] value="\n    "
        childNodes[1]: Element[176,230] name="stop" selfClosing name[177,181] content[230,230] startTag[176,230]
          attributes[0]: Attribute[182,194] name="offset" value="0.5" name[182,188] value[190,193]
          attributes[1]: Attribute[195,227] name="stop-color" value="rgb(50.0%, 0%, .0%)" name[195,205] value[207,226]
        childNodes[2]: Text[230,233] value="\n  "
      childNodes[2]: Text[250,253] value="\n  "
      childNodes[3]: Element[253,309] name="solidColor" selfClosing name[254,264] content[309,309] startTag[253,309]
        attributes[0]: Attribute[265,272] name="id" value="c1" name[265,267] value[269,271]
        attributes[1]: Attribute[273,307] name="solid-color" value="lightgoldenrodyellow" name[273,284] value[286,306]
      childNodes[4]: Text[309,310] value="\n"
    childNodes[2]: Text[317,320] value="\n  "
    childNodes[3]: Element[320,402] name="rect" selfClosing name[321,325] content[402,402] startTag[320,402]
      attributes[0]: Attribute[326,335] name="id" value="rect" name[326,328] value[330,334]
      attributes[1]: Attribute[336,347] name="width" value="100" name[336,341] value[343,346]
      attributes[2]: Attribute[348,360] name="height" value="100" name[348,354] value[356,359]
      attributes[3]: Attribute[361,381] name="fill" value="rgb(15,16,17)" name[361,365] value[367,380]
      attributes[4]: Attribute[382,399] name="stroke" value="darkgrey" name[382,388] value[390,398]
    childNodes[4]: Text[402,405] value="\n  "
    childNodes[5]: Element[405,486] name="circle" selfClosing name[406,412] content[486,486] startTag[405,486]
      attributes[0]: Attribute[413,424] name="id" value="circle" name[413,415] value[417,423]
      attributes[1]: Attribute[425,433] name="cx" value="100" name[425,427] value[429,432]
      attributes[2]: Attribute[434,442] name="cy" value="100" name[434,436] value[438,441]
      attributes[3]: Attribute[443,449] name="r" value="30" name[443,444] value[446,448]
      attributes[4]: Attribute[450,465] name="fill" value="url(#g1)" name[450,454] value[456,464]
      attributes[5]: Attribute[466,483] name="stroke" value="url(#c1)" name[466,472] value[474,482]
    childNodes[6]: Text[486,489] value="\n  "
    childNodes[7]: Element[489,581] name="ellipse" selfClosing name[490,497] content[581,581] startTag[489,581]
      attributes[0]: Attribute[498,510] name="id" value="ellipse" name[498,500] value[502,509]
      attributes[1]: Attribute[511,519] name="cx" value="100" name[511,513] value[515,518]
      attributes[2]: Attribute[520,528] name="cy" value="100" name[520,522] value[524,527]
      attributes[3]: Attribute[529,536] name="rx" value="30" name[529,531] value[533,535]
      attributes[4]: Attribute[537,544] name="ry" value="30" name[537,539] value[541,543]
      attributes[5]: Attribute[545,565] name="style" value="fill:#ffffff" name[545,550] value[552,564]
      attributes[6]: Attribute[566,578] name="fill" value="black" name[566,570] value[572,577]
    childNodes[8]: Text[581,582] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0.5" stop-color="rgb(50.0%, 0%, .0%)"/>
  </linearGradient>
  <solidColor id="c1" solid-color="lightgoldenrodyellow"/>
</defs>
  <rect
  id="rect" width="100" height="100" fill="rgb(15,16,17)" stroke="darkgrey"
/>
  <circle id="circle" cx="100" cy="100" r="30" fill="url(#g1)" stroke="url(#c1)"/>
  <ellipse
  id="ellipse" cx="100" cy="100" rx="30" ry="30" style="fill:#ffffff"
  fill="black"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0.5" stop-color="rgb(50.0%, 0%, .0%)"/>
  </linearGradient>
  <solidColor id="c1" solid-color="lightgoldenrodyellow"/>
</defs>
  <rect id="rect" width="100" height="100" fill="rgb(15,16,17)" stroke="darkgrey"/>
  <circle id="circle" cx="100" cy="100" r="30" fill="url(#g1)" stroke="url(#c1)"/>
  <ellipse id="ellipse" cx="100" cy="100" rx="30" ry="30" style="fill:#ffffff" fill="black"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0.5" stop-color="rgb(50.0%, 0%, .0%)"/>
  </linearGradient>
  <solidColor id="c1" solid-color="lightgoldenrodyellow"/>
</defs>
  <rect id="rect" width="100" height="100" fill="rgb(15,16,17)" stroke="darkgrey"/>
  <circle id="circle" cx="100" cy="100" r="30" fill="url(#g1)" stroke="url(#c1)"/>
  <ellipse id="ellipse" cx="100" cy="100" rx="30" ry="30" style="fill:#fff" fill="black"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><solidColor id="c1" solid-color="lightgoldenrodyellow"/><rect id="rect" fill="rgb(15,16,17)" stroke="darkgrey" height="100" width="100"/><circle id="circle" fill="rgb(50.0%, 0%, .0%)" cx="100" cy="100" r="30" stroke="url(#c1)"/><circle id="ellipse" fill="#ffffff" cx="100" cy="100" r="30"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" version="1.1">
<defs>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0.5" stop-color="rgb(50.0%, 0%, .0%)" />
  </linearGradient>
  <solidColor id="c1" solid-color="lightgoldenrodyellow"/>
</defs>
  <rect id="rect" width="100" height="100" fill="rgb(15,16,17)" stroke="darkgrey" />
  <circle id="circle" cx="100" cy="100" r="30" fill="url(#g1)" stroke="url(#c1)" />
  <ellipse id="ellipse" cx="100" cy="100" rx="30" ry="30" style="fill:#ffffff" fill="black" />
</svg>

```
