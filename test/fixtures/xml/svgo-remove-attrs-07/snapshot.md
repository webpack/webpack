## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,60|48,49|60,61]" open[0,62|1,4] text[62,67] attr[83,85|87,88|86,87|88,89]" open[67,90|68,82] text[90,99] attr[105,115|117,120|116,117|120,121]" attr[122,128|130,132|129,130|132,133]" open[99,135|100,104|133,134]/ text[135,140] close[140,157|142,156] text[157,162] attr[168,169|171,172|170,171|172,173]" attr[174,175|177,179|176,177|179,180]" attr[181,185|187,199|186,187|199,200]" open[162,201|163,167] text[201,204] close[204,211|206,210] text[211,216] attr[222,223|225,226|224,225|226,227]" attr[228,229|231,233|230,231|233,234]" attr[235,239|241,253|240,241|253,254]" open[216,255|217,221] text[255,258] close[258,265|260,264] text[265,270] attr[276,277|279,280|278,279|280,281]" attr[282,283|285,287|284,285|287,288]" attr[289,293|295,302|294,295|302,303]" open[270,304|271,275] text[304,307] close[307,314|309,313] text[314,315] close[315,321|317,320] text[321,322] end=322
```

## parses: tree

```
Document[0,322]
  childNodes: Element[0,321] name="svg" name[1,4] content[62,315] startTag[0,62] endTag[315,321]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,61] name="viewBox" value="0 0 150 150" name[40,47] value[49,60]
    childNodes[0]: Text[62,67] value="\n    "
    childNodes[1]: Element[67,157] name="linearGradient" name[68,82] content[90,140] startTag[67,90] endTag[140,157]
      attributes: Attribute[83,89] name="id" value="A" name[83,85] value[87,88]
      childNodes[0]: Text[90,99] value="\n        "
      childNodes[1]: Element[99,135] name="stop" selfClosing name[100,104] content[135,135] startTag[99,135]
        attributes[0]: Attribute[105,121] name="stop-color" value="ReD" name[105,115] value[117,120]
        attributes[1]: Attribute[122,133] name="offset" value="5%" name[122,128] value[130,132]
      childNodes[2]: Text[135,140] value="\n    "
    childNodes[2]: Text[157,162] value="\n    "
    childNodes[3]: Element[162,211] name="text" name[163,167] content[201,204] startTag[162,201] endTag[204,211]
      attributes[0]: Attribute[168,173] name="x" value="0" name[168,169] value[171,172]
      attributes[1]: Attribute[174,180] name="y" value="32" name[174,175] value[177,179]
      attributes[2]: Attribute[181,200] name="fill" value="currentColor" name[181,185] value[187,199]
      childNodes: Text[201,204] value="uwu"
    childNodes[4]: Text[211,216] value="\n    "
    childNodes[5]: Element[216,265] name="text" name[217,221] content[255,258] startTag[216,255] endTag[258,265]
      attributes[0]: Attribute[222,227] name="x" value="0" name[222,223] value[225,226]
      attributes[1]: Attribute[228,234] name="y" value="64" name[228,229] value[231,233]
      attributes[2]: Attribute[235,254] name="fill" value="currentcolor" name[235,239] value[241,253]
      childNodes: Text[255,258] value="owo"
    childNodes[6]: Text[265,270] value="\n    "
    childNodes[7]: Element[270,314] name="text" name[271,275] content[304,307] startTag[270,304] endTag[307,314]
      attributes[0]: Attribute[276,281] name="x" value="0" name[276,277] value[279,280]
      attributes[1]: Attribute[282,288] name="y" value="96" name[282,283] value[285,287]
      attributes[2]: Attribute[289,303] name="fill" value="url(#A)" name[289,293] value[295,302]
      childNodes: Text[304,307] value="eue"
    childNodes[8]: Text[314,315] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
    <linearGradient id="A">
        <stop stop-color="ReD" offset="5%"/>
    </linearGradient>
    <text x="0" y="32" fill="currentColor">uwu</text>
    <text x="0" y="64" fill="currentcolor">owo</text>
    <text x="0" y="96" fill="url(#A)">eue</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg"><text fill="currentColor" x="0" y="32">uwu</text><text fill="currentcolor" x="0" y="64">owo</text><text fill="red" x="0" y="96">eue</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
