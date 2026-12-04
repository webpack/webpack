## tokenizes: tokens

```
attr[5,12|14,23|13,14|23,24]" attr[25,30|32,58|31,32|58,59]" open[0,60|1,4] text[60,65] attr[73,75|77,78|76,77|78,79]" attr[80,81|83,84|82,83|84,85]" attr[86,87|89,90|88,89|90,91]" attr[92,97|99,101|98,99|101,102]" attr[103,109|111,113|110,111|113,114]" attr[115,126|128,142|127,128|142,143]" open[65,144|66,72] text[144,153] attr[162,173|175,179|174,175|179,180]" open[153,182|154,161|180,181]/ text[182,187] close[187,196|189,195] text[196,201] attr[207,209|211,212|210,211|212,213]" attr[214,215|217,218|216,217|218,219]" attr[220,221|223,224|222,223|224,225]" attr[226,231|233,235|232,233|235,236]" attr[237,243|245,247|244,245|247,248]" open[201,249|202,206] text[249,258] attr[261,266|268,283|267,268|283,284]" open[258,286|259,260|284,285]/ text[286,291] close[291,298|293,297] text[298,303] attr[309,310|312,314|311,312|314,315]" attr[316,317|319,321|318,319|321,322]" attr[323,328|330,343|329,330|343,344]" open[303,345|304,308] text[345,348] close[348,355|350,354] text[355,356] close[356,362|358,361] text[362,363] end=363
```

## parses: tree

```
Document[0,363]
  childNodes: Element[0,362] name="svg" name[1,4] content[60,356] startTag[0,60] endTag[356,362]
    attributes[0]: Attribute[5,24] name="viewBox" value="0 0 50 50" name[5,12] value[14,23]
    attributes[1]: Attribute[25,59] name="xmlns" value="http://www.w3.org/2000/svg" name[25,30] value[32,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,196] name="filter" name[66,72] content[144,187] startTag[65,144] endTag[187,196]
      attributes[0]: Attribute[73,79] name="id" value="a" name[73,75] value[77,78]
      attributes[1]: Attribute[80,85] name="x" value="0" name[80,81] value[83,84]
      attributes[2]: Attribute[86,91] name="y" value="0" name[86,87] value[89,90]
      attributes[3]: Attribute[92,102] name="width" value="50" name[92,97] value[99,101]
      attributes[4]: Attribute[103,114] name="height" value="50" name[103,109] value[111,113]
      attributes[5]: Attribute[115,143] name="filterUnits" value="userSpaceOnUse" name[115,126] value[128,142]
      childNodes[0]: Text[144,153] value="\n        "
      childNodes[1]: Element[153,182] name="feFlood" selfClosing name[154,161] content[182,182] startTag[153,182]
        attributes: Attribute[162,180] name="flood-color" value="#aaa" name[162,173] value[175,179]
      childNodes[2]: Text[182,187] value="\n    "
    childNodes[2]: Text[196,201] value="\n    "
    childNodes[3]: Element[201,298] name="mask" name[202,206] content[249,291] startTag[201,249] endTag[291,298]
      attributes[0]: Attribute[207,213] name="id" value="b" name[207,209] value[211,212]
      attributes[1]: Attribute[214,219] name="x" value="0" name[214,215] value[217,218]
      attributes[2]: Attribute[220,225] name="y" value="0" name[220,221] value[223,224]
      attributes[3]: Attribute[226,236] name="width" value="50" name[226,231] value[233,235]
      attributes[4]: Attribute[237,248] name="height" value="50" name[237,243] value[245,247]
      childNodes[0]: Text[249,258] value="\n        "
      childNodes[1]: Element[258,286] name="g" selfClosing name[259,260] content[286,286] startTag[258,286]
        attributes: Attribute[261,284] name="style" value="filter: url(#a)" name[261,266] value[268,283]
      childNodes[2]: Text[286,291] value="\n    "
    childNodes[4]: Text[298,303] value="\n    "
    childNodes[5]: Element[303,355] name="text" name[304,308] content[345,348] startTag[303,345] endTag[348,355]
      attributes[0]: Attribute[309,315] name="x" value="16" name[309,310] value[312,314]
      attributes[1]: Attribute[316,322] name="y" value="16" name[316,317] value[319,321]
      attributes[2]: Attribute[323,344] name="style" value="mask: url(#b)" name[323,328] value[330,343]
      childNodes: Text[345,348] value="•ᴗ•"
    childNodes[6]: Text[355,356] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
    <filter id="a" x="0" y="0" width="50" height="50" filterUnits="userSpaceOnUse">
        <feFlood flood-color="#aaa"/>
    </filter>
    <mask id="b" x="0" y="0" width="50" height="50">
        <g style="filter: url(#a)"/>
    </mask>
    <text x="16" y="16" style="mask: url(#b)">•ᴗ•</text>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg"><filter x="0" y="0" height="50" id="a" width="50" filterUnits="userSpaceOnUse"><feFlood flood-color="#aaa"/></filter><mask x="0" y="0" height="50" id="b" width="50"><g style="filter:url(#a)"/></mask><text x="16" y="16" style="mask:url(#b)">•ᴗ•</text></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
