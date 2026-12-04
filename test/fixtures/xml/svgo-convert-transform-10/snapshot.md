## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,63|59,60|63,64]" attr[65,72|74,91|73,74|91,92]" open[0,93|1,4] text[93,98] attr[104,105|107,108|106,107|108,109]" attr[110,111|113,114|112,113|114,115]" attr[116,121|123,125|122,123|125,126]" attr[127,133|135,137|134,135|137,138]" attr[139,148|150,169|149,150|169,170]" open[98,172|99,103|170,171]/ text[172,177] attr[183,184|186,187|185,186|187,188]" attr[189,190|192,193|191,192|193,194]" attr[195,200|202,204|201,202|204,205]" attr[206,212|214,216|213,214|216,217]" attr[218,227|229,248|228,229|248,249]" open[177,251|178,182|249,250]/ text[251,252] close[252,258|254,257] text[258,259] end=259
```

## parses: tree

```
Document[0,259]
  childNodes: Element[0,258] name="svg" name[1,4] content[93,252] startTag[0,93] endTag[252,258]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="500" name[40,45] value[47,50]
    attributes[2]: Attribute[52,64] name="height" value="500" name[52,58] value[60,63]
    attributes[3]: Attribute[65,92] name="viewBox" value="-100 -100 100 100" name[65,72] value[74,91]
    childNodes[0]: Text[93,98] value="\n    "
    childNodes[1]: Element[98,172] name="rect" selfClosing name[99,103] content[172,172] startTag[98,172]
      attributes[0]: Attribute[104,109] name="x" value="0" name[104,105] value[107,108]
      attributes[1]: Attribute[110,115] name="y" value="0" name[110,111] value[113,114]
      attributes[2]: Attribute[116,126] name="width" value="10" name[116,121] value[123,125]
      attributes[3]: Attribute[127,138] name="height" value="20" name[127,133] value[135,137]
      attributes[4]: Attribute[139,170] name="transform" value="matrix(1,0,0,1,3,0)" name[139,148] value[150,169]
    childNodes[2]: Text[172,177] value="\n    "
    childNodes[3]: Element[177,251] name="rect" selfClosing name[178,182] content[251,251] startTag[177,251]
      attributes[0]: Attribute[183,188] name="x" value="0" name[183,184] value[186,187]
      attributes[1]: Attribute[189,194] name="y" value="0" name[189,190] value[192,193]
      attributes[2]: Attribute[195,205] name="width" value="10" name[195,200] value[202,204]
      attributes[3]: Attribute[206,217] name="height" value="20" name[206,212] value[214,216]
      attributes[4]: Attribute[218,249] name="transform" value="matrix(1,0,0,1,3,3)" name[218,227] value[229,248]
    childNodes[4]: Text[251,252] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="-100 -100 100 100">
    <rect x="0" y="0" width="10" height="20" transform="matrix(1,0,0,1,3,0)"/>
    <rect x="0" y="0" width="10" height="20" transform="matrix(1,0,0,1,3,3)"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="500" viewBox="-100 -100 100 100" width="500" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H10V20H0" transform="translate(3)"/><path d="M0 0H10V20H0" transform="translate(3 3)"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
