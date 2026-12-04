## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,55|46,54] text[55,64] open[64,69|65,68] text[69,82] open[82,90|83,89] close[90,99|92,98] text[99,112] attr[131,137|139,143|138,139|143,144]" attr[145,150|152,156|151,152|156,157]" attr[158,159|161,166|160,161|166,167]" attr[168,169|171,176|170,171|176,177]" attr[178,194|196,200|195,196|200,201]" open[112,202|113,130] close[202,222|204,221] text[222,231] close[231,237|233,236] text[237,246] open[246,256|247,254|254,255]/ text[256,261] close[261,272|263,271] text[272,277] open[277,286|278,285] text[286,295] open[295,307|296,305|305,306]/ text[307,312] close[312,322|314,321] text[322,323] close[323,329|325,328] text[329,330] end=330
```

## parses: tree

```
Document[0,330]
  childNodes: Element[0,329] name="svg" name[1,4] content[40,323] startTag[0,40] endTag[323,329]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,272] name="metadata" name[46,54] content[55,261] startTag[45,55] endTag[261,272]
      childNodes[0]: Text[55,64] value="\n        "
      childNodes[1]: Element[64,237] name="sfw" name[65,68] content[69,231] startTag[64,69] endTag[231,237]
        childNodes[0]: Text[69,82] value="\n            "
        childNodes[1]: Element[82,99] name="slices" name[83,89] content[90,90] startTag[82,90] endTag[90,99]
        childNodes[2]: Text[99,112] value="\n            "
        childNodes[3]: Element[112,222] name="sliceSourceBounds" name[113,130] content[202,202] startTag[112,202] endTag[202,222]
          attributes[0]: Attribute[131,144] name="height" value="67.3" name[131,137] value[139,143]
          attributes[1]: Attribute[145,157] name="width" value="85.9" name[145,150] value[152,156]
          attributes[2]: Attribute[158,167] name="y" value="-40.8" name[158,159] value[161,166]
          attributes[3]: Attribute[168,177] name="x" value="-42.5" name[168,169] value[171,176]
          attributes[4]: Attribute[178,201] name="bottomLeftOrigin" value="true" name[178,194] value[196,200]
        childNodes[4]: Text[222,231] value="\n        "
      childNodes[2]: Text[237,246] value="\n        "
      childNodes[3]: Element[246,256] name="ellipse" selfClosing name[247,254] content[256,256] startTag[246,256]
      childNodes[4]: Text[256,261] value="\n    "
    childNodes[2]: Text[272,277] value="\n    "
    childNodes[3]: Element[277,322] name="ellipse" name[278,285] content[286,312] startTag[277,286] endTag[312,322]
      childNodes[0]: Text[286,295] value="\n        "
      childNodes[1]: Element[295,307] name="font-face" selfClosing name[296,305] content[307,307] startTag[295,307]
      childNodes[2]: Text[307,312] value="\n    "
    childNodes[4]: Text[322,323] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <metadata>
        <sfw>
            <slices/>
            <sliceSourceBounds height="67.3" width="85.9" y="-40.8" x="-42.5" bottomLeftOrigin="true"/>
        </sfw>
        <ellipse/>
    </metadata>
    <ellipse>
        <font-face/>
    </ellipse>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><ellipse>
        <font-face/>
    </ellipse></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
