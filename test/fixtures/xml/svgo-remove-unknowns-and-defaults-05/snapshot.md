## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[48,52|54,57|53,54|57,58]" open[45,59|46,47] text[59,68] attr[71,75|77,80|76,77|80,81]" open[68,82|69,70] text[82,95] attr[98,102|104,109|103,104|109,110]" open[95,111|96,97] text[111,128] attr[131,135|137,142|136,137|142,143]" open[128,144|129,130] text[144,165] attr[171,175|177,180|176,177|180,181]" attr[182,183|185,200|184,185|200,201]" open[165,203|166,170|201,202]/ text[203,220] close[220,224|222,223] text[224,237] close[237,241|239,240] text[241,254] attr[260,264|266,269|265,266|269,270]" attr[271,272|274,291|273,274|291,292]" open[254,294|255,259|292,293]/ text[294,307] attr[313,315|317,320|316,317|320,321]" attr[322,326|328,331|327,328|331,332]" attr[333,334|336,353|335,336|353,354]" open[307,356|308,312|354,355]/ text[356,365] close[365,369|367,368] text[369,374] close[374,378|376,377] text[378,379] close[379,385|381,384] text[385,386] end=386
```

## parses: tree

```
Document[0,386]
  childNodes: Element[0,385] name="svg" name[1,4] content[40,379] startTag[0,40] endTag[379,385]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,378] name="g" name[46,47] content[59,374] startTag[45,59] endTag[374,378]
      attributes: Attribute[48,58] name="fill" value="red" name[48,52] value[54,57]
      childNodes[0]: Text[59,68] value="\n        "
      childNodes[1]: Element[68,369] name="g" name[69,70] content[82,365] startTag[68,82] endTag[365,369]
        attributes: Attribute[71,81] name="fill" value="red" name[71,75] value[77,80]
        childNodes[0]: Text[82,95] value="\n            "
        childNodes[1]: Element[95,241] name="g" name[96,97] content[111,237] startTag[95,111] endTag[237,241]
          attributes: Attribute[98,110] name="fill" value="green" name[98,102] value[104,109]
          childNodes[0]: Text[111,128] value="\n                "
          childNodes[1]: Element[128,224] name="g" name[129,130] content[144,220] startTag[128,144] endTag[220,224]
            attributes: Attribute[131,143] name="fill" value="green" name[131,135] value[137,142]
            childNodes[0]: Text[144,165] value="\n                    "
            childNodes[1]: Element[165,203] name="path" selfClosing name[166,170] content[203,203] startTag[165,203]
              attributes[0]: Attribute[171,181] name="fill" value="red" name[171,175] value[177,180]
              attributes[1]: Attribute[182,201] name="d" value="M18.8 86.9l39.2" name[182,183] value[185,200]
            childNodes[2]: Text[203,220] value="\n                "
          childNodes[2]: Text[224,237] value="\n            "
        childNodes[2]: Text[241,254] value="\n            "
        childNodes[3]: Element[254,294] name="path" selfClosing name[255,259] content[294,294] startTag[254,294]
          attributes[0]: Attribute[260,270] name="fill" value="red" name[260,264] value[266,269]
          attributes[1]: Attribute[271,292] name="d" value="M118.8 186.9l79.2" name[271,272] value[274,291]
        childNodes[4]: Text[294,307] value="\n            "
        childNodes[5]: Element[307,356] name="path" selfClosing name[308,312] content[356,356] startTag[307,356]
          attributes[0]: Attribute[313,321] name="id" value="red" name[313,315] value[317,320]
          attributes[1]: Attribute[322,332] name="fill" value="red" name[322,326] value[328,331]
          attributes[2]: Attribute[333,354] name="d" value="M118.8 186.9l79.2" name[333,334] value[336,353]
        childNodes[6]: Text[356,365] value="\n        "
      childNodes[2]: Text[369,374] value="\n    "
    childNodes[2]: Text[378,379] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <g fill="red">
        <g fill="red">
            <g fill="green">
                <g fill="green">
                    <path fill="red" d="M18.8 86.9l39.2"/>
                </g>
            </g>
            <path fill="red" d="M118.8 186.9l79.2"/>
            <path id="red" fill="red" d="M118.8 186.9l79.2"/>
        </g>
    </g>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="red"><g fill="red"><path d="M18.8 86.9l39.2"/><path d="M118.8 186.9l79.2"/><path d="M118.8 186.9l79.2" fill="red" id="red"/></g></g></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
