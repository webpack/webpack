## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[83,85|87,89|86,87|89,90]" open[67,91|68,82] text[91,100] attr[106,116|118,121|117,118|121,122]" attr[123,129|131,133|130,131|133,134]" open[100,136|101,105|134,135]/ text[136,141] close[141,158|143,157] text[158,163] attr[169,170|172,173|171,172|173,174]" attr[175,176|178,180|177,178|180,181]" attr[182,186|188,192|187,188|192,193]" open[163,194|164,168] text[194,197] close[197,204|199,203] text[204,209] attr[215,216|218,219|217,218|219,220]" attr[221,222|224,226|223,224|226,227]" attr[228,232|234,238|233,234|238,239]" open[209,240|210,214] text[240,243] close[243,250|245,249] text[250,255] attr[261,262|264,265|263,264|265,266]" attr[267,268|270,272|269,270|272,273]" attr[274,278|280,288|279,280|288,289]" open[255,290|256,260] text[290,293] close[293,300|295,299] text[300,301] close[301,307|303,306] text[307,308] end=308
```

## parses: tree

```
Document[0,308]
  childNodes: Element[0,307] name="svg" name[1,4] content[62,301] startTag[0,62] endTag[301,307]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 150 150" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,158] name="linearGradient" name[68,82] content[91,141] startTag[67,91] endTag[141,158]
      attributes: Attribute[83,90] name="id" value="Aa" name[83,85] value[87,89]
      childNodes[0]: Text[91,100] value="\n        "
      childNodes[1]: Element[100,136] name="stop" selfClosing name[101,105] content[136,136] startTag[100,136]
        attributes[0]: Attribute[106,122] name="stop-color" value="ReD" name[106,116] value[118,121]
        attributes[1]: Attribute[123,134] name="offset" value="5%" name[123,129] value[131,133]
      childNodes[2]: Text[136,141] value="\n    "
    childNodes[2]: Text[158,163] value="\n    "
    childNodes[3]: Element[163,204] name="text" name[164,168] content[194,197] startTag[163,194] endTag[197,204]
      attributes[0]: Attribute[169,174] name="x" value="0" name[169,170] value[172,173]
      attributes[1]: Attribute[175,181] name="y" value="32" name[175,176] value[178,180]
      attributes[2]: Attribute[182,193] name="fill" value="gold" name[182,186] value[188,192]
      childNodes: Text[194,197] value="uwu"
    childNodes[4]: Text[204,209] value="\n    "
    childNodes[5]: Element[209,250] name="text" name[210,214] content[240,243] startTag[209,240] endTag[243,250]
      attributes[0]: Attribute[215,220] name="x" value="0" name[215,216] value[218,219]
      attributes[1]: Attribute[221,227] name="y" value="64" name[221,222] value[224,226]
      attributes[2]: Attribute[228,239] name="fill" value="GOLD" name[228,232] value[234,238]
      childNodes: Text[240,243] value="owo"
    childNodes[6]: Text[250,255] value="\n    "
    childNodes[7]: Element[255,300] name="text" name[256,260] content[290,293] startTag[255,290] endTag[293,300]
      attributes[0]: Attribute[261,266] name="x" value="0" name[261,262] value[264,265]
      attributes[1]: Attribute[267,273] name="y" value="96" name[267,268] value[270,272]
      attributes[2]: Attribute[274,289] name="fill" value="url(#Aa)" name[274,278] value[280,288]
      childNodes: Text[290,293] value="eue"
    childNodes[8]: Text[300,301] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
    <linearGradient id="Aa">
        <stop stop-color="ReD" offset="5%"/>
    </linearGradient>
    <text x="0" y="32" fill="gold">uwu</text>
    <text x="0" y="64" fill="GOLD">owo</text>
    <text x="0" y="96" fill="url(#Aa)">eue</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg"><text fill="gold" x="0" y="32">uwu</text><text fill="gold" x="0" y="64">owo</text><text fill="red" x="0" y="96">eue</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
