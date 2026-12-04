## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,52|46,47|52,53]" attr[54,60|62,64|61,62|64,65]" attr[66,83|85,101|84,85|101,102]" open[0,103|1,4] text[103,108] open[108,114|109,113] text[114,123] attr[131,133|135,149|134,135|149,150]" open[123,151|124,130] text[151,164] attr[174,176|178,179|177,178|179,180]" attr[181,183|185,187|184,185|187,188]" open[164,190|165,173|188,189]/ text[190,199] close[199,208|201,207] text[208,213] close[213,220|215,219] text[220,230] close[230,236|232,235] text[236,237] end=237
```

## parses: tree

```
Document[0,237]
  childNodes: Element[0,236] name="svg" name[1,4] content[103,230] startTag[0,103] endTag[230,236]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,53] name="width" value="100.5" name[40,45] value[47,52]
    attributes[2]: Attribute[54,65] name="height" value=".5" name[54,60] value[62,64]
    attributes[3]: Attribute[66,102] name="enable-background" value="new 0 0 100.5 .5" name[66,83] value[85,101]
    childNodes[0]: Text[103,108] value="\n    "
    childNodes[1]: Element[108,220] name="defs" name[109,113] content[114,213] startTag[108,114] endTag[213,220]
      childNodes[0]: Text[114,123] value="\n        "
      childNodes[1]: Element[123,208] name="filter" name[124,130] content[151,199] startTag[123,151] endTag[199,208]
        attributes: Attribute[131,150] name="id" value="ShiftBGAndBlur" name[131,133] value[135,149]
        childNodes[0]: Text[151,164] value="\n            "
        childNodes[1]: Element[164,190] name="feOffset" selfClosing name[165,173] content[190,190] startTag[164,190]
          attributes[0]: Attribute[174,180] name="dx" value="0" name[174,176] value[178,179]
          attributes[1]: Attribute[181,188] name="dy" value="75" name[181,183] value[185,187]
        childNodes[2]: Text[190,199] value="\n        "
      childNodes[2]: Text[208,213] value="\n    "
    childNodes[2]: Text[220,230] value="\n    test\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100.5" height=".5" enable-background="new 0 0 100.5 .5">
    <defs>
        <filter id="ShiftBGAndBlur">
            <feOffset dx="0" dy="75"/>
        </filter>
    </defs>
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height=".5" width="100.5" xmlns="http://www.w3.org/2000/svg"><filter id="ShiftBGAndBlur"><feOffset dx="0" dy="75"/></filter>
    test
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
