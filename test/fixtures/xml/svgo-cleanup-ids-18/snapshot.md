## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] open[110,116|111,115] text[116,125] attr[133,135|137,140|136,137|140,141]" attr[142,146|148,151|147,148|151,152]" attr[153,155|157,159|156,157|159,160]" attr[161,163|165,167|164,165|167,168]" attr[169,170|172,174|171,172|174,175]" open[125,177|126,132|175,176]/ text[177,186] attr[192,194|196,200|195,196|200,201]" attr[202,206|208,212|207,208|212,213]" attr[214,215|217,220|216,217|220,221]" attr[222,223|225,227|224,225|227,228]" attr[229,234|236,239|235,236|239,240]" attr[241,247|249,252|248,249|252,253]" open[186,255|187,191|253,254]/ text[255,260] close[260,267|262,266] text[267,272] attr[277,281|283,287|282,283|287,288]" open[272,290|273,276|288,289]/ text[290,295] attr[300,304|306,311|305,306|311,312]" open[295,314|296,299|312,313]/ text[314,315] close[315,321|317,320] text[321,322] end=322
```

## parses: tree

```
Document[0,322]
  childNodes: Element[0,321] name="svg" name[1,4] content[105,315] startTag[0,105] endTag[315,321]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 230 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,267] name="defs" name[111,115] content[116,260] startTag[110,116] endTag[260,267]
      childNodes[0]: Text[116,125] value="\n        "
      childNodes[1]: Element[125,177] name="circle" selfClosing name[126,132] content[177,177] startTag[125,177]
        attributes[0]: Attribute[133,141] name="id" value="abc" name[133,135] value[137,140]
        attributes[1]: Attribute[142,152] name="fill" value="red" name[142,146] value[148,151]
        attributes[2]: Attribute[153,160] name="cx" value="60" name[153,155] value[157,159]
        attributes[3]: Attribute[161,168] name="cy" value="60" name[161,163] value[165,167]
        attributes[4]: Attribute[169,175] name="r" value="50" name[169,170] value[172,174]
      childNodes[2]: Text[177,186] value="\n        "
      childNodes[3]: Element[186,255] name="rect" selfClosing name[187,191] content[255,255] startTag[186,255]
        attributes[0]: Attribute[192,201] name="id" value="rect" name[192,194] value[196,200]
        attributes[1]: Attribute[202,213] name="fill" value="blue" name[202,206] value[208,212]
        attributes[2]: Attribute[214,221] name="x" value="120" name[214,215] value[217,220]
        attributes[3]: Attribute[222,228] name="y" value="10" name[222,223] value[225,227]
        attributes[4]: Attribute[229,240] name="width" value="100" name[229,234] value[236,239]
        attributes[5]: Attribute[241,253] name="height" value="100" name[241,247] value[249,252]
      childNodes[4]: Text[255,260] value="\n    "
    childNodes[2]: Text[267,272] value="\n    "
    childNodes[3]: Element[272,290] name="use" selfClosing name[273,276] content[290,290] startTag[272,290]
      attributes: Attribute[277,288] name="href" value="#abc" name[277,281] value[283,287]
    childNodes[4]: Text[290,295] value="\n    "
    childNodes[5]: Element[295,314] name="use" selfClosing name[296,299] content[314,314] startTag[295,314]
      attributes: Attribute[300,312] name="href" value="#rect" name[300,304] value[306,311]
    childNodes[6]: Text[314,315] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <defs>
        <circle id="abc" fill="red" cx="60" cy="60" r="50"/>
        <rect id="rect" fill="blue" x="120" y="10" width="100" height="100"/>
    </defs>
    <use href="#abc"/>
    <use href="#rect"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 230 120" xmlns="http://www.w3.org/2000/svg"><defs><circle fill="red" id="abc" cx="60" cy="60" r="50"/><path fill="blue" id="rect" d="M120 10H220V110H120z"/></defs><use href="#abc"/><use href="#rect"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
