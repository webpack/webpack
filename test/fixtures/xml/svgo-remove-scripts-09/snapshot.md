## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,79|50,51|79,80]" attr[81,88|90,101|89,90|101,102]" open[0,103|1,4] text[103,106] attr[109,113|115,173|114,115|173,174]" open[106,175|107,108] text[175,180] attr[186,187|189,191|188,189|191,192]" open[180,193|181,185] text[193,197] close[197,204|199,203] text[204,207] close[207,211|209,210] text[211,214] attr[217,225|227,301|226,227|301,302]" open[214,303|215,216] text[303,308] attr[314,315|317,319|316,317|319,320]" open[308,321|309,313] text[321,326] close[326,333|328,332] text[333,336] close[336,340|338,339] text[340,343] attr[346,350|352,410|351,352|410,411]" open[343,412|344,345] text[412,417] attr[423,424|426,428|425,426|428,429]" open[417,430|418,422] text[430,433] close[433,440|435,439] text[440,443] close[443,447|445,446] text[447,450] attr[453,457|459,493|458,459|493,494]" open[450,495|451,452] text[495,500] attr[506,507|509,511|508,509|511,512]" open[500,513|501,505] text[513,516] close[516,523|518,522] text[523,526] close[526,530|528,529] text[530,533] attr[536,540|542,560|541,542|560,561]" open[533,562|534,535] text[562,567] attr[573,574|576,578|575,576|578,579]" open[567,580|568,572] text[580,588] close[588,595|590,594] text[595,598] close[598,602|600,601] text[602,603] close[603,609|605,608] text[609,610] end=610
```

## parses: tree

```
Document[0,610]
  childNodes: Element[0,609] name="svg" name[1,4] content[103,603] startTag[0,103] endTag[603,609]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,80] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[40,49] value[51,79]
    attributes[2]: Attribute[81,102] name="viewBox" value="0 0 100 100" name[81,88] value[90,101]
    childNodes[0]: Text[103,106] value="\n  "
    childNodes[1]: Element[106,211] name="a" name[107,108] content[175,207] startTag[106,175] endTag[207,211]
      attributes: Attribute[109,174] name="href" value="data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==" name[109,113] value[115,173]
      childNodes[0]: Text[175,180] value="\n    "
      childNodes[1]: Element[180,204] name="text" name[181,185] content[193,197] startTag[180,193] endTag[197,204]
        attributes: Attribute[186,192] name="y" value="10" name[186,187] value[189,191]
        childNodes: Text[193,197] value="HTML"
      childNodes[2]: Text[204,207] value="\n  "
    childNodes[2]: Text[211,214] value="\n  "
    childNodes[3]: Element[214,340] name="a" name[215,216] content[303,336] startTag[214,303] endTag[336,340]
      attributes: Attribute[217,302] name="uwu:href" value="DATA:application/xhtml+xml;charset=utf-8,%3Cscript%3Ealert(1)%3C/script%3E" name[217,225] value[227,301]
      childNodes[0]: Text[303,308] value="\n    "
      childNodes[1]: Element[308,333] name="text" name[309,313] content[321,326] startTag[308,321] endTag[326,333]
        attributes: Attribute[314,320] name="y" value="20" name[314,315] value[317,319]
        childNodes: Text[321,326] value="XHTML"
      childNodes[2]: Text[333,336] value="\n  "
    childNodes[4]: Text[340,343] value="\n  "
    childNodes[5]: Element[343,447] name="a" name[344,345] content[412,443] startTag[343,412] endTag[443,447]
      attributes: Attribute[346,411] name="href" value="data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+" name[346,350] value[352,410]
      childNodes[0]: Text[412,417] value="\n    "
      childNodes[1]: Element[417,440] name="text" name[418,422] content[430,433] startTag[417,430] endTag[433,440]
        attributes: Attribute[423,429] name="y" value="30" name[423,424] value[426,428]
        childNodes: Text[430,433] value="SVG"
      childNodes[2]: Text[440,443] value="\n  "
    childNodes[6]: Text[447,450] value="\n  "
    childNodes[7]: Element[450,530] name="a" name[451,452] content[495,526] startTag[450,495] endTag[526,530]
      attributes: Attribute[453,494] name="href" value="data:image/png;base64,iVBORw0KGgo=" name[453,457] value[459,493]
      childNodes[0]: Text[495,500] value="\n    "
      childNodes[1]: Element[500,523] name="text" name[501,505] content[513,516] startTag[500,513] endTag[516,523]
        attributes: Attribute[506,512] name="y" value="40" name[506,507] value[509,511]
        childNodes: Text[513,516] value="PNG"
      childNodes[2]: Text[523,526] value="\n  "
    childNodes[8]: Text[530,533] value="\n  "
    childNodes[9]: Element[533,602] name="a" name[534,535] content[562,598] startTag[533,562] endTag[598,602]
      attributes: Attribute[536,561] name="href" value="vbscript:msgbox(1)" name[536,540] value[542,560]
      childNodes[0]: Text[562,567] value="\n    "
      childNodes[1]: Element[567,595] name="text" name[568,572] content[580,588] startTag[567,580] endTag[588,595]
        attributes: Attribute[573,579] name="y" value="50" name[573,574] value[576,578]
        childNodes: Text[580,588] value="VBScript"
      childNodes[2]: Text[595,598] value="\n  "
    childNodes[10]: Text[602,603] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"
  viewBox="0 0 100 100"
>
  <a href="data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==">
    <text y="10">HTML</text>
  </a>
  <a
  uwu:href="DATA:application/xhtml+xml;charset=utf-8,%3Cscript%3Ealert(1)%3C/script%3E"
>
    <text y="20">XHTML</text>
  </a>
  <a href="data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+">
    <text y="30">SVG</text>
  </a>
  <a href="data:image/png;base64,iVBORw0KGgo=">
    <text y="40">PNG</text>
  </a>
  <a href="vbscript:msgbox(1)">
    <text y="50">VBScript</text>
  </a>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><a href="data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg=="><text y="10">HTML</text></a><a uwu:href="DATA:application/xhtml+xml;charset=utf-8,%3Cscript%3Ealert(1)%3C/script%3E"><text y="20">XHTML</text></a><a href="data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+"><text y="30">SVG</text></a><a href="data:image/png;base64,iVBORw0KGgo="><text y="40">PNG</text></a><a href="vbscript:msgbox(1)"><text y="50">VBScript</text></a></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 100 100">
  <a href="data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==">
    <text y="10">HTML</text>
  </a>
  <a uwu:href="DATA:application/xhtml+xml;charset=utf-8,%3Cscript%3Ealert(1)%3C/script%3E">
    <text y="20">XHTML</text>
  </a>
  <a href="data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+">
    <text y="30">SVG</text>
  </a>
  <a href="data:image/png;base64,iVBORw0KGgo=">
    <text y="40">PNG</text>
  </a>
  <a href="vbscript:msgbox(1)">
    <text y="50">VBScript</text>
  </a>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 100 100">
  <a href="data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==">
    <text y="10">HTML</text>
  </a>
  <a uwu:href="DATA:application/xhtml+xml;charset=utf-8,%3Cscript%3Ealert(1)%3C/script%3E">
    <text y="20">XHTML</text>
  </a>
  <a href="data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIi8+">
    <text y="30">SVG</text>
  </a>
  <a href="data:image/png;base64,iVBORw0KGgo=">
    <text y="40">PNG</text>
  </a>
  <a href="vbscript:msgbox(1)">
    <text y="50">VBScript</text>
  </a>
</svg>

```
