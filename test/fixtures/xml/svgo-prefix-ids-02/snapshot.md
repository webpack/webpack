## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,70] open[70,76|71,75] text[76,85] attr[101,103|105,115|104,105|115,116]" open[85,117|86,100] text[117,130] attr[136,142|144,146|143,144|146,147]" attr[148,158|160,165|159,160|165,166]" open[130,168|131,135|166,167]/ text[168,181] attr[187,193|195,198|194,195|198,199]" attr[200,210|212,216|211,212|216,217]" open[181,219|182,186|217,218]/ text[219,228] close[228,245|230,244] text[245,250] close[250,257|252,256] text[257,262] attr[268,272|274,290|273,274|290,291]" attr[292,293|295,297|294,295|297,298]" attr[299,300|302,304|301,302|304,305]" attr[306,311|313,316|312,313|316,317]" attr[318,324|326,329|325,326|329,330]" open[262,332|263,267|330,331]/ text[332,333] close[333,339|335,338] text[339,340] end=340
```

## parses: tree

```
Document[0,340]
  childNodes: Element[0,339] name="svg" name[1,4] content[65,333] startTag[0,65] endTag[333,339]
    attributes[0]: Attribute[5,16] name="width" value="120" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="120" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,257] name="defs" name[71,75] content[76,250] startTag[70,76] endTag[250,257]
      childNodes[0]: Text[76,85] value="\n        "
      childNodes[1]: Element[85,245] name="linearGradient" name[86,100] content[117,228] startTag[85,117] endTag[228,245]
        attributes: Attribute[101,116] name="id" value="MyGradient" name[101,103] value[105,115]
        childNodes[0]: Text[117,130] value="\n            "
        childNodes[1]: Element[130,168] name="stop" selfClosing name[131,135] content[168,168] startTag[130,168]
          attributes[0]: Attribute[136,147] name="offset" value="5%" name[136,142] value[144,146]
          attributes[1]: Attribute[148,166] name="stop-color" value="green" name[148,158] value[160,165]
        childNodes[2]: Text[168,181] value="\n            "
        childNodes[3]: Element[181,219] name="stop" selfClosing name[182,186] content[219,219] startTag[181,219]
          attributes[0]: Attribute[187,199] name="offset" value="95%" name[187,193] value[195,198]
          attributes[1]: Attribute[200,217] name="stop-color" value="gold" name[200,210] value[212,216]
        childNodes[4]: Text[219,228] value="\n        "
      childNodes[2]: Text[245,250] value="\n    "
    childNodes[2]: Text[257,262] value="\n    "
    childNodes[3]: Element[262,332] name="rect" selfClosing name[263,267] content[332,332] startTag[262,332]
      attributes[0]: Attribute[268,291] name="fill" value="url(#MyGradient)" name[268,272] value[274,290]
      attributes[1]: Attribute[292,298] name="x" value="10" name[292,293] value[295,297]
      attributes[2]: Attribute[299,305] name="y" value="10" name[299,300] value[302,304]
      attributes[3]: Attribute[306,317] name="width" value="100" name[306,311] value[313,316]
      attributes[4]: Attribute[318,330] name="height" value="100" name[318,324] value[326,329]
    childNodes[4]: Text[332,333] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="MyGradient">
            <stop offset="5%" stop-color="green"/>
            <stop offset="95%" stop-color="gold"/>
        </linearGradient>
    </defs>
    <rect fill="url(#MyGradient)" x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="120" width="120" xmlns="http://www.w3.org/2000/svg"><linearGradient id="MyGradient"><stop offset="5%" stop-color="green"/><stop offset="95%" stop-color="gold"/></linearGradient><path d="M10 10H110V110H10z" fill="url(#MyGradient)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
