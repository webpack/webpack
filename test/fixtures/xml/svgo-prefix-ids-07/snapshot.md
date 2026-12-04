## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,70] open[70,77|71,76] text[77,184] close[184,192|186,191] text[192,197] attr[203,208|210,214|209,210|214,215]" attr[216,217|219,221|218,219|221,222]" attr[223,224|226,228|225,226|228,229]" attr[230,235|237,240|236,237|240,241]" attr[242,248|250,253|249,250|253,254]" open[197,256|198,202|254,255]/ text[256,261] attr[267,272|274,274|273,274|274,275]" attr[276,278|280,284|279,280|284,285]" attr[286,287|289,291|288,289|291,292]" attr[293,294|296,298|295,296|298,299]" attr[300,305|307,310|306,307|310,311]" attr[312,318|320,323|319,320|323,324]" open[261,326|262,266|324,325]/ text[326,327] close[327,333|329,332] text[333,334] end=334
```

## parses: tree

```
Document[0,334]
  childNodes: Element[0,333] name="svg" name[1,4] content[65,327] startTag[0,65] endTag[327,333]
    attributes[0]: Attribute[5,16] name="width" value="120" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="120" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,70] value="\n    "
    childNodes[1]: Element[70,192] name="style" name[71,76] content[77,184] startTag[70,77] endTag[184,192]
      childNodes: Text[77,184] value="\n        .test {\n            color: blue;\n        }\n        #test {\n            color: red;\n        }\n\n    "
    childNodes[2]: Text[192,197] value="\n    "
    childNodes[3]: Element[197,256] name="rect" selfClosing name[198,202] content[256,256] startTag[197,256]
      attributes[0]: Attribute[203,215] name="class" value="test" name[203,208] value[210,214]
      attributes[1]: Attribute[216,222] name="x" value="10" name[216,217] value[219,221]
      attributes[2]: Attribute[223,229] name="y" value="10" name[223,224] value[226,228]
      attributes[3]: Attribute[230,241] name="width" value="100" name[230,235] value[237,240]
      attributes[4]: Attribute[242,254] name="height" value="100" name[242,248] value[250,253]
    childNodes[4]: Text[256,261] value="\n    "
    childNodes[5]: Element[261,326] name="rect" selfClosing name[262,266] content[326,326] startTag[261,326]
      attributes[0]: Attribute[267,275] name="class" name[267,272] value[274,274]
      attributes[1]: Attribute[276,285] name="id" value="test" name[276,278] value[280,284]
      attributes[2]: Attribute[286,292] name="x" value="10" name[286,287] value[289,291]
      attributes[3]: Attribute[293,299] name="y" value="10" name[293,294] value[296,298]
      attributes[4]: Attribute[300,311] name="width" value="100" name[300,305] value[307,310]
      attributes[5]: Attribute[312,324] name="height" value="100" name[312,318] value[320,323]
    childNodes[6]: Text[326,327] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="120" height="120" xmlns="http://www.w3.org/2000/svg">
    <style>
        .test {
            color: blue;
        }
        #test {
            color: red;
        }

    </style>
    <rect class="test" x="10" y="10" width="100" height="100"/>
    <rect class="" id="test" x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="120" width="120" xmlns="http://www.w3.org/2000/svg"><style>.test{color:blue}#test{color:red}</style><rect height="100" width="100" x="10" y="10" class="test"/><rect height="100" width="100" x="10" y="10" id="test"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
