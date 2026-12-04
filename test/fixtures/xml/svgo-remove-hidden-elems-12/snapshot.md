## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" attr[17,23|25,28|24,25|28,29]" attr[30,35|37,63|36,37|63,64]" open[0,65|1,4] text[65,68] open[68,75|69,74] text[75,110] close[110,118|112,117] text[118,121] attr[127,128|130,132|129,130|132,133]" attr[134,135|137,139|136,137|139,140]" attr[141,146|148,150|147,148|150,151]" attr[152,158|160,162|159,160|162,163]" attr[164,168|170,174|169,170|174,175]" open[121,178|122,126|176,177]/ text[178,181] attr[184,194|196,202|195,196|202,203]" open[181,204|182,183] text[204,209] attr[215,216|218,220|217,218|220,221]" attr[222,223|225,227|224,225|227,228]" attr[229,234|236,238|235,236|238,239]" attr[240,246|248,250|247,248|250,251]" attr[252,256|258,261|257,258|261,262]" open[209,265|210,214|263,264]/ text[265,268] close[268,272|270,271] text[272,275] attr[281,282|284,289|283,284|289,290]" attr[291,292|294,299|293,294|299,300]" attr[301,306|308,310|307,308|310,311]" attr[312,318|320,322|319,320|322,323]" attr[324,328|330,333|329,330|333,334]" open[275,336|276,280|334,335]/ text[336,339] attr[342,352|354,360|353,354|360,361]" open[339,362|340,341] text[362,367] attr[373,374|376,379|375,376|379,380]" attr[381,382|384,387|383,384|387,388]" attr[389,394|396,398|395,396|398,399]" attr[400,406|408,410|407,408|410,411]" attr[412,416|418,422|417,418|422,423]" attr[424,434|436,443|435,436|443,444]" open[367,447|368,372|445,446]/ text[447,450] close[450,454|452,453] text[454,457] attr[463,464|466,468|465,466|468,469]" attr[470,471|473,475|472,473|475,476]" attr[477,482|484,486|483,484|486,487]" attr[488,494|496,498|495,496|498,499]" attr[500,510|512,518|511,512|518,519]" attr[520,525|527,528|526,527|528,529]" open[457,532|458,462|530,531]/ text[532,533] close[533,539|535,538] text[539,540] end=540
```

## parses: tree

```
Document[0,540]
  childNodes: Element[0,539] name="svg" name[1,4] content[65,533] startTag[0,65] endTag[533,539]
    attributes[0]: Attribute[5,16] name="width" value="480" name[5,10] value[12,15]
    attributes[1]: Attribute[17,29] name="height" value="360" name[17,23] value[25,28]
    attributes[2]: Attribute[30,64] name="xmlns" value="http://www.w3.org/2000/svg" name[30,35] value[37,63]
    childNodes[0]: Text[65,68] value="\n  "
    childNodes[1]: Element[68,118] name="style" name[69,74] content[75,110] startTag[68,75] endTag[110,118]
      childNodes: Text[75,110] value="\n    .a { visibility: visible; }\n  "
    childNodes[2]: Text[118,121] value="\n  "
    childNodes[3]: Element[121,178] name="rect" selfClosing name[122,126] content[178,178] startTag[121,178]
      attributes[0]: Attribute[127,133] name="x" value="96" name[127,128] value[130,132]
      attributes[1]: Attribute[134,140] name="y" value="96" name[134,135] value[137,139]
      attributes[2]: Attribute[141,151] name="width" value="96" name[141,146] value[148,150]
      attributes[3]: Attribute[152,163] name="height" value="96" name[152,158] value[160,162]
      attributes[4]: Attribute[164,175] name="fill" value="lime" name[164,168] value[170,174]
    childNodes[4]: Text[178,181] value="\n  "
    childNodes[5]: Element[181,272] name="g" name[182,183] content[204,268] startTag[181,204] endTag[268,272]
      attributes: Attribute[184,203] name="visibility" value="hidden" name[184,194] value[196,202]
      childNodes[0]: Text[204,209] value="\n    "
      childNodes[1]: Element[209,265] name="rect" selfClosing name[210,214] content[265,265] startTag[209,265]
        attributes[0]: Attribute[215,221] name="x" value="96" name[215,216] value[218,220]
        attributes[1]: Attribute[222,228] name="y" value="96" name[222,223] value[225,227]
        attributes[2]: Attribute[229,239] name="width" value="96" name[229,234] value[236,238]
        attributes[3]: Attribute[240,251] name="height" value="96" name[240,246] value[248,250]
        attributes[4]: Attribute[252,262] name="fill" value="red" name[252,256] value[258,261]
      childNodes[2]: Text[265,268] value="\n  "
    childNodes[6]: Text[272,275] value="\n  "
    childNodes[7]: Element[275,336] name="rect" selfClosing name[276,280] content[336,336] startTag[275,336]
      attributes[0]: Attribute[281,290] name="x" value="196.5" name[281,282] value[284,289]
      attributes[1]: Attribute[291,300] name="y" value="196.5" name[291,292] value[294,299]
      attributes[2]: Attribute[301,311] name="width" value="95" name[301,306] value[308,310]
      attributes[3]: Attribute[312,323] name="height" value="95" name[312,318] value[320,322]
      attributes[4]: Attribute[324,334] name="fill" value="red" name[324,328] value[330,333]
    childNodes[8]: Text[336,339] value="\n  "
    childNodes[9]: Element[339,454] name="g" name[340,341] content[362,450] startTag[339,362] endTag[450,454]
      attributes: Attribute[342,361] name="visibility" value="hidden" name[342,352] value[354,360]
      childNodes[0]: Text[362,367] value="\n    "
      childNodes[1]: Element[367,447] name="rect" selfClosing name[368,372] content[447,447] startTag[367,447]
        attributes[0]: Attribute[373,380] name="x" value="196" name[373,374] value[376,379]
        attributes[1]: Attribute[381,388] name="y" value="196" name[381,382] value[384,387]
        attributes[2]: Attribute[389,399] name="width" value="96" name[389,394] value[396,398]
        attributes[3]: Attribute[400,411] name="height" value="96" name[400,406] value[408,410]
        attributes[4]: Attribute[412,423] name="fill" value="lime" name[412,416] value[418,422]
        attributes[5]: Attribute[424,444] name="visibility" value="visible" name[424,434] value[436,443]
      childNodes[2]: Text[447,450] value="\n  "
    childNodes[10]: Text[454,457] value="\n  "
    childNodes[11]: Element[457,532] name="rect" selfClosing name[458,462] content[532,532] startTag[457,532]
      attributes[0]: Attribute[463,469] name="x" value="96" name[463,464] value[466,468]
      attributes[1]: Attribute[470,476] name="y" value="96" name[470,471] value[473,475]
      attributes[2]: Attribute[477,487] name="width" value="96" name[477,482] value[484,486]
      attributes[3]: Attribute[488,499] name="height" value="96" name[488,494] value[496,498]
      attributes[4]: Attribute[500,519] name="visibility" value="hidden" name[500,510] value[512,518]
      attributes[5]: Attribute[520,529] name="class" value="a" name[520,525] value[527,528]
    childNodes[12]: Text[532,533] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg width="480" height="360" xmlns="http://www.w3.org/2000/svg">
  <style>
    .a { visibility: visible; }
  </style>
  <rect x="96" y="96" width="96" height="96" fill="lime"/>
  <g visibility="hidden">
    <rect x="96" y="96" width="96" height="96" fill="red"/>
  </g>
  <rect x="196.5" y="196.5" width="95" height="95" fill="red"/>
  <g visibility="hidden">
    <rect x="196" y="196" width="96" height="96" fill="lime" visibility="visible"/>
  </g>
  <rect x="96" y="96" width="96" height="96" visibility="hidden" class="a"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg height="360" width="480" xmlns="http://www.w3.org/2000/svg"><style>.a{visibility:visible}</style><rect height="96" width="96" x="96" y="96" fill="lime"/><g visibility="hidden"><rect height="96" width="96" x="96" y="96" fill="red"/></g><rect height="95" width="95" x="196.5" y="196.5" fill="red"/><g visibility="hidden"><rect height="96" width="96" x="196" y="196" fill="lime" visibility="visible"/></g><rect height="96" width="96" x="96" y="96" visibility="hidden" class="a"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
