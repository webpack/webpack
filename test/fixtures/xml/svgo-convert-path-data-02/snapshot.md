## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,52|54,69|53,54|69,70]" open[45,72|46,50|70,71]/ text[72,77] attr[83,84|86,113|85,86|113,114]" open[77,116|78,82|114,115]/ text[116,121] attr[127,128|130,171|129,130|171,172]" open[121,174|122,126|172,173]/ text[174,179] attr[185,186|188,209|187,188|209,210]" open[179,212|180,184|210,211]/ text[212,217] attr[223,224|226,255|225,226|255,256]" open[217,258|218,222|256,257]/ text[258,263] attr[269,270|272,300|271,272|300,301]" open[263,303|264,268|301,302]/ text[303,304] close[304,310|306,309] text[310,311] end=311
```

## parses: tree

```
Document[0,311]
  childNodes: Element[0,310] name="svg" name[1,4] content[40,304] startTag[0,40] endTag[304,310]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,72] name="path" selfClosing name[46,50] content[72,72] startTag[45,72]
      attributes: Attribute[51,70] name="d" value="M 10,50 L 20,30" name[51,52] value[54,69]
    childNodes[2]: Text[72,77] value="\n    "
    childNodes[3]: Element[77,116] name="path" selfClosing name[78,82] content[116,116] startTag[77,116]
      attributes: Attribute[83,114] name="d" value="M 10,50 C 20,30 40,50 60,70" name[83,84] value[86,113]
    childNodes[4]: Text[116,121] value="\n    "
    childNodes[5]: Element[121,174] name="path" selfClosing name[122,126] content[174,174] startTag[121,174]
      attributes: Attribute[127,172] name="d" value="M 10,50 C 20,30 40,50 60,70 S 20,30 30,60" name[127,128] value[130,171]
    childNodes[6]: Text[174,179] value="\n    "
    childNodes[7]: Element[179,212] name="path" selfClosing name[180,184] content[212,212] startTag[179,212]
      attributes: Attribute[185,210] name="d" value="M 10,50 Q 30,60 30,70" name[185,186] value[188,209]
    childNodes[8]: Text[212,217] value="\n    "
    childNodes[9]: Element[217,258] name="path" selfClosing name[218,222] content[258,258] startTag[217,258]
      attributes: Attribute[223,256] name="d" value="M 10,50 Q 30,60 30,70 T 40,70" name[223,224] value[226,255]
    childNodes[10]: Text[258,263] value="\n    "
    childNodes[11]: Element[263,303] name="path" selfClosing name[264,268] content[303,303] startTag[263,303]
      attributes: Attribute[269,301] name="d" value="M 10,50 A 20,60 45 0,1 40,70" name[269,270] value[272,300]
    childNodes[12]: Text[303,304] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path d="M 10,50 L 20,30"/>
    <path d="M 10,50 C 20,30 40,50 60,70"/>
    <path d="M 10,50 C 20,30 40,50 60,70 S 20,30 30,60"/>
    <path d="M 10,50 Q 30,60 30,70"/>
    <path d="M 10,50 Q 30,60 30,70 T 40,70"/>
    <path d="M 10,50 A 20,60 45 0,1 40,70"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M10 50"/><path d="M10 50c10-20 30 0 50 20"/><path d="M10 50c10-20 30 0 50 20s-40-40-30-10"/><path d="M10 50q20 10 20 20"/><path d="M10 50q20 10 20 20t10 0"/><path d="M10 50a20 60 45 0130 20"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
