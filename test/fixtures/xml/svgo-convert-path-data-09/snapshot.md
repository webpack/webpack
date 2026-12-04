## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,111|53,54|111,112]" open[45,114|46,50|112,113]/ text[114,119] attr[125,126|128,178|127,128|178,179]" open[119,181|120,124|179,180]/ text[181,186] attr[192,193|195,228|194,195|228,229]" open[186,231|187,191|229,230]/ text[231,236] attr[242,243|245,288|244,245|288,289]" open[236,291|237,241|289,290]/ text[291,296] attr[302,303|305,357|304,305|357,358]" open[296,360|297,301|358,359]/ text[360,361] close[361,367|363,366] text[367,368] end=368
```

## parses: tree

```
Document[0,368]
  childNodes: Element[0,367] name="svg" name[1,4] content[40,361] startTag[0,40] endTag[361,367]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,114] name="path" selfClosing name[46,50] content[114,114] startTag[45,114]
      attributes: Attribute[51,112] name="d" value="M100,200 C100,100 450,100 250,200 C50,300 400,300 400,200" name[51,52] value[54,111]
    childNodes[2]: Text[114,119] value="\n    "
    childNodes[3]: Element[119,181] name="path" selfClosing name[120,124] content[181,181] startTag[119,181]
      attributes: Attribute[125,179] name="d" value="M100,200 S250,100 250,200 C250,300 300,250 400,200" name[125,126] value[128,178]
    childNodes[4]: Text[181,186] value="\n    "
    childNodes[5]: Element[186,231] name="path" selfClosing name[187,191] content[231,231] startTag[186,231]
      attributes: Attribute[192,229] name="d" value="M100,200 C100,200 250,100 250,200" name[192,193] value[195,228]
    childNodes[6]: Text[231,236] value="\n    "
    childNodes[7]: Element[236,291] name="path" selfClosing name[237,241] content[291,291] startTag[236,291]
      attributes: Attribute[242,289] name="d" value="M200,300 Q400,50 600,300 Q 800,550 1000,300" name[242,243] value[245,288]
    childNodes[8]: Text[291,296] value="\n    "
    childNodes[9]: Element[296,360] name="path" selfClosing name[297,301] content[360,360] startTag[296,360]
      attributes: Attribute[302,358] name="d" value="M200,300 Q400,50 600,300 T1000,300 Q1200,50 1400,300" name[302,303] value[305,357]
    childNodes[10]: Text[360,361] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M100,200 C100,100 450,100 250,200 C50,300 400,300 400,200"/>
    <path d="M100,200 S250,100 250,200 C250,300 300,250 400,200"/>
    <path d="M100,200 C100,200 250,100 250,200"/>
    <path d="M200,300 Q400,50 600,300 Q 800,550 1000,300"/>
    <path d="M200,300 Q400,50 600,300 T1000,300 Q1200,50 1400,300"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M100 200c0-100 350-100 150 0s150 100 150 0"/><path d="M100 200s150-100 150 0 50 50 150 0"/><path d="M100 200s150-100 150 0"/><path d="M200 300q200-250 400 0t400 0"/><path d="M200 300q200-250 400 0t400 0 400 0"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
