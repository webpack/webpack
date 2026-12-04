## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] open[63,69|64,68] text[69,74] attr[80,81|83,97|82,83|97,98]" attr[99,101|103,104|102,103|104,105]" open[74,107|75,79|105,106]/ text[107,110] close[110,117|112,116] text[117,120] attr[125,129|131,133|130,131|133,134]" open[120,136|121,124|134,135]/ text[136,139] attr[144,151|153,156|152,153|156,157]" attr[158,162|164,166|163,164|166,167]" open[139,169|140,143|167,168]/ text[169,170] close[170,176|172,175] text[176,177] end=177
```

## parses: tree

```
Document[0,177]
  childNodes: Element[0,176] name="svg" name[1,4] content[60,170] startTag[0,60] endTag[170,176]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 64 64" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,117] name="defs" name[64,68] content[69,110] startTag[63,69] endTag[110,117]
      childNodes[0]: Text[69,74] value="\n    "
      childNodes[1]: Element[74,107] name="path" selfClosing name[75,79] content[107,107] startTag[74,107]
        attributes[0]: Attribute[80,98] name="d" value="M15.852 62.452" name[80,81] value[83,97]
        attributes[1]: Attribute[99,105] name="id" value="a" name[99,101] value[103,104]
      childNodes[2]: Text[107,110] value="\n  "
    childNodes[2]: Text[117,120] value="\n  "
    childNodes[3]: Element[120,136] name="use" selfClosing name[121,124] content[136,136] startTag[120,136]
      attributes: Attribute[125,134] name="href" value="#a" name[125,129] value[131,133]
    childNodes[4]: Text[136,139] value="\n  "
    childNodes[5]: Element[139,169] name="use" selfClosing name[140,143] content[169,169] startTag[139,169]
      attributes[0]: Attribute[144,157] name="opacity" value=".35" name[144,151] value[153,156]
      attributes[1]: Attribute[158,167] name="href" value="#a" name[158,162] value[164,166]
    childNodes[6]: Text[169,170] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <path d="M15.852 62.452" id="a"/>
  </defs>
  <use href="#a"/>
  <use opacity=".35" href="#a"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><path d="M15.852 62.452" id="a"/></defs><use href="#a"/><use href="#a" opacity=".35"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
