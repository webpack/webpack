## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,82|53,54|82,83]" open[45,85|46,50|83,84]/ text[85,90] attr[96,97|99,131|98,99|131,132]" open[90,134|91,95|132,133]/ text[134,139] attr[145,146|148,204|147,148|204,205]" open[139,207|140,144|205,206]/ text[207,212] attr[218,219|221,270|220,221|270,271]" open[212,273|213,217|271,272]/ text[273,278] attr[284,285|287,379|286,287|379,380]" open[278,382|279,283|380,381]/ text[382,387] attr[393,394|396,461|395,396|461,462]" open[387,464|388,392|462,463]/ text[464,469] attr[475,476|478,611|477,478|611,612]" open[469,614|470,474|612,613]/ text[614,619] attr[625,626|628,764|627,628|764,765]" open[619,767|620,624|765,766]/ text[767,772] attr[778,779|781,878|780,781|878,879]" open[772,881|773,777|879,880]/ text[881,882] close[882,888|884,887] text[888,889] end=889
```

## parses: tree

```
Document[0,889]
  childNodes: Element[0,888] name="svg" name[1,4] content[40,882] startTag[0,40] endTag[882,888]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,85] name="path" selfClosing name[46,50] content[85,85] startTag[45,85]
      attributes: Attribute[51,83] name="d" value="M0 0L0 0c2.761 0 5 2.239 5 5" name[51,52] value[54,82]
    childNodes[2]: Text[85,90] value="\n    "
    childNodes[3]: Element[90,134] name="path" selfClosing name[91,95] content[134,134] startTag[90,134]
      attributes: Attribute[96,132] name="d" value="M0 0L0 0c2.761 0 5 2.239 5 5l5-5" name[96,97] value[99,131]
    childNodes[4]: Text[134,139] value="\n    "
    childNodes[5]: Element[139,207] name="path" selfClosing name[140,144] content[207,207] startTag[139,207]
      attributes: Attribute[145,205] name="d" value="M15 10c-2.761 0-5-2.239-5-5s2.239-5 5-5s5 2.239 5 5l-5 5" name[145,146] value[148,204]
    childNodes[6]: Text[207,212] value="\n    "
    childNodes[7]: Element[212,273] name="path" selfClosing name[213,217] content[273,273] startTag[212,273]
      attributes: Attribute[218,271] name="d" value="M41.008 0.102c1.891 0.387 3.393 1.841 3.849 3.705" name[218,219] value[221,270]
    childNodes[8]: Text[273,278] value="\n    "
    childNodes[9]: Element[278,382] name="path" selfClosing name[279,283] content[382,382] startTag[278,382]
      attributes: Attribute[284,380] name="d" value="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767 0.917-3.32 2.301-4.209" name[284,285] value[287,379]
    childNodes[10]: Text[382,387] value="\n    "
    childNodes[11]: Element[387,464] name="path" selfClosing name[388,392] content[464,464] startTag[387,464]
      attributes: Attribute[393,462] name="d" value="M60 0c-2.761 0-5 2.239-5 5s2.239 5 5 5s5-2.239 5-5S62.761 0 60 0z" name[393,394] value[396,461]
    childNodes[12]: Text[464,469] value="\n    "
    childNodes[13]: Element[469,614] name="path" selfClosing name[470,474] content[614,614] startTag[469,614]
      attributes: Attribute[475,612] name="d" value="M15 23.54 c-2.017,0 -3.87,-.7 -5.33,-1.87 -.032,-.023 -.068,-.052 -.11,-.087 .042,.035 .078,.064 .11,.087 .048,.04 .08,.063 .08,.063 " name[475,476] value[478,611]
    childNodes[14]: Text[614,619] value="\n    "
    childNodes[15]: Element[619,767] name="path" selfClosing name[620,624] content[767,767] startTag[619,767]
      attributes: Attribute[625,765] name="d" value="M-9.5,82.311c-2.657,0-4.81-2.152-4.81-4.811c0-2.656,2.153-4.811,4.81-4.811S-4.69,74.844-4.69,77.5 C-4.69,80.158-6.843,82.311-9.5,82.311z" name[625,626] value[628,764]
    childNodes[16]: Text[767,772] value="\n    "
    childNodes[17]: Element[772,881] name="path" selfClosing name[773,777] content[881,881] startTag[772,881]
      attributes: Attribute[778,879] name="d" value="M1.5,13.4561 C1.5,15.3411 3.033,16.8751 4.918,16.8751 C6.478,16.8751 7.84,15.8201 8.229,14.3101 Z" name[778,779] value[781,878]
    childNodes[18]: Text[881,882] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0L0 0c2.761 0 5 2.239 5 5"/>
    <path d="M0 0L0 0c2.761 0 5 2.239 5 5l5-5"/>
    <path d="M15 10c-2.761 0-5-2.239-5-5s2.239-5 5-5s5 2.239 5 5l-5 5"/>
    <path d="M41.008 0.102c1.891 0.387 3.393 1.841 3.849 3.705"/>
    <path d="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767 0.917-3.32 2.301-4.209"/>
    <path d="M60 0c-2.761 0-5 2.239-5 5s2.239 5 5 5s5-2.239 5-5S62.761 0 60 0z"/>
    <path d="M15 23.54 c-2.017,0 -3.87,-.7 -5.33,-1.87 -.032,-.023 -.068,-.052 -.11,-.087 .042,.035 .078,.064 .11,.087 .048,.04 .08,.063 .08,.063 "/>
    <path d="M-9.5,82.311c-2.657,0-4.81-2.152-4.81-4.811c0-2.656,2.153-4.811,4.81-4.811S-4.69,74.844-4.69,77.5 C-4.69,80.158-6.843,82.311-9.5,82.311z"/>
    <path d="M1.5,13.4561 C1.5,15.3411 3.033,16.8751 4.918,16.8751 C6.478,16.8751 7.84,15.8201 8.229,14.3101 Z"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0c2.761 0 5 2.239 5 5"/><path d="M0 0c2.761 0 5 2.239 5 5l5-5"/><path d="M15 10c-2.761 0-5-2.239-5-5s2.239-5 5-5 5 2.239 5 5l-5 5"/><path d="M41.008.102c1.891.387 3.393 1.841 3.849 3.705"/><path d="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767.917-3.32 2.301-4.209"/><path d="M60 0c-2.761 0-5 2.239-5 5s2.239 5 5 5 5-2.239 5-5-2.239-5-5-5z"/><path d="M15 23.54c-2.017 0-3.87-.7-5.33-1.87-.032-.023-.068-.052-.11-.087.042.035.078.064.11.087.048.04.08.063.08.063"/><path d="M-9.5 82.311c-2.657 0-4.81-2.152-4.81-4.811 0-2.656 2.153-4.811 4.81-4.811s4.81 2.155 4.81 4.811C-4.69 80.158-6.843 82.311-9.5 82.311z"/><path d="M1.5 13.4561C1.5 15.3411 3.033 16.8751 4.918 16.8751 6.478 16.8751 7.84 15.8201 8.229 14.3101"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
