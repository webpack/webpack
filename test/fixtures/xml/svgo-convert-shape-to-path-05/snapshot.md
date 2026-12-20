## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,51|46,47|51,52]" attr[53,59|61,65|60,61|65,66]" attr[67,74|76,85|75,76|85,86]" open[0,87|1,4] text[87,90] attr[96,97|99,105|98,99|105,106]" attr[107,108|110,116|109,110|116,117]" attr[118,123|125,131|124,125|131,132]" attr[133,139|141,147|140,141|147,148]" open[90,150|91,95|148,149]/ text[150,153] attr[159,161|163,170|162,163|170,171]" attr[172,174|176,183|175,176|183,184]" attr[185,187|189,196|188,189|196,197]" attr[198,200|202,208|201,202|208,209]" open[153,211|154,158|209,210]/ text[211,214] attr[224,230|232,262|231,232|262,263]" open[214,265|215,223|263,264]/ text[265,268] attr[277,283|285,315|284,285|315,316]" open[268,318|269,276|316,317]/ text[318,321] attr[329,331|333,340|332,333|340,341]" attr[342,344|346,353|345,346|353,354]" attr[355,356|358,365|357,358|365,366]" open[321,368|322,328|366,367]/ text[368,371] attr[380,382|384,391|383,384|391,392]" attr[393,395|397,404|396,397|404,405]" attr[406,408|410,417|409,410|417,418]" attr[419,421|423,429|422,423|429,430]" open[371,432|372,379|430,431]/ text[432,433] close[433,439|435,438] text[439,440] end=440
```

## parses: tree

```
Document[0,440]
  childNodes: Element[0,439] name="svg" name[1,4] content[87,433] startTag[0,87] endTag[433,439]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,52] name="width" value="65mm" name[40,45] value[47,51]
    attributes[2]: Attribute[53,66] name="height" value="45mm" name[53,59] value[61,65]
    attributes[3]: Attribute[67,86] name="viewBox" value="0 0 65 45" name[67,74] value[76,85]
    childNodes[0]: Text[87,90] value="\n  "
    childNodes[1]: Element[90,150] name="rect" selfClosing name[91,95] content[150,150] startTag[90,150]
      attributes[0]: Attribute[96,106] name="x" value="26.614" name[96,97] value[99,105]
      attributes[1]: Attribute[107,117] name="y" value="29.232" name[107,108] value[110,116]
      attributes[2]: Attribute[118,132] name="width" value="34.268" name[118,123] value[125,131]
      attributes[3]: Attribute[133,148] name="height" value="8.1757" name[133,139] value[141,147]
    childNodes[2]: Text[150,153] value="\n  "
    childNodes[3]: Element[153,211] name="line" selfClosing name[154,158] content[211,211] startTag[153,211]
      attributes[0]: Attribute[159,171] name="x1" value="26.6142" name[159,161] value[163,170]
      attributes[1]: Attribute[172,184] name="y1" value="29.2322" name[172,174] value[176,183]
      attributes[2]: Attribute[185,197] name="x2" value="34.2682" name[185,187] value[189,196]
      attributes[3]: Attribute[198,209] name="y2" value="8.1757" name[198,200] value[202,208]
    childNodes[4]: Text[211,214] value="\n  "
    childNodes[5]: Element[214,265] name="polyline" selfClosing name[215,223] content[265,265] startTag[214,265]
      attributes: Attribute[224,263] name="points" value="26.6142,29.2322 34.2682,8.1757" name[224,230] value[232,262]
    childNodes[6]: Text[265,268] value="\n  "
    childNodes[7]: Element[268,318] name="polygon" selfClosing name[269,276] content[318,318] startTag[268,318]
      attributes: Attribute[277,316] name="points" value="26.6142,29.2322 34.2682,8.1757" name[277,283] value[285,315]
    childNodes[8]: Text[318,321] value="\n  "
    childNodes[9]: Element[321,368] name="circle" selfClosing name[322,328] content[368,368] startTag[321,368]
      attributes[0]: Attribute[329,341] name="cx" value="26.6142" name[329,331] value[333,340]
      attributes[1]: Attribute[342,354] name="cy" value="29.2322" name[342,344] value[346,353]
      attributes[2]: Attribute[355,366] name="r" value="34.2682" name[355,356] value[358,365]
    childNodes[10]: Text[368,371] value="\n  "
    childNodes[11]: Element[371,432] name="ellipse" selfClosing name[372,379] content[432,432] startTag[371,432]
      attributes[0]: Attribute[380,392] name="cx" value="26.6142" name[380,382] value[384,391]
      attributes[1]: Attribute[393,405] name="cy" value="29.2322" name[393,395] value[397,404]
      attributes[2]: Attribute[406,418] name="rx" value="34.2682" name[406,408] value[410,417]
      attributes[3]: Attribute[419,430] name="ry" value="8.1757" name[419,421] value[423,429]
    childNodes[12]: Text[432,433] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="65mm" height="45mm"
  viewBox="0 0 65 45"
>
  <rect x="26.614" y="29.232" width="34.268" height="8.1757"/>
  <line x1="26.6142" y1="29.2322" x2="34.2682" y2="8.1757"/>
  <polyline points="26.6142,29.2322 34.2682,8.1757"/>
  <polygon points="26.6142,29.2322 34.2682,8.1757"/>
  <circle cx="26.6142" cy="29.2322" r="34.2682"/>
  <ellipse cx="26.6142" cy="29.2322" rx="34.2682" ry="8.1757"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgPathData":true,"convertSvgShapes":true,"sortAttributes":true}: code

```
<svg height="45mm" width="65mm" viewBox="0 0 65 45" xmlns="http://www.w3.org/2000/svg"><rect height="8.1757" width="34.268" x="26.614" y="29.232"/><line x1="26.6142" x2="34.2682" y1="29.2322" y2="8.1757"/><path d="M26.6142 29.2322"/><path d="M26.6142 29.2322"/><circle cx="26.6142" cy="29.2322" r="34.2682"/><ellipse cx="26.6142" cy="29.2322" rx="34.2682" ry="8.1757"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="65mm" height="45mm" viewBox="0 0 65 45">
  <rect x="26.614" y="29.232" width="34.268" height="8.1757"/>
  <line x1="26.6142" y1="29.2322" x2="34.2682" y2="8.1757"/>
  <polyline points="26.6142,29.2322 34.2682,8.1757"/>
  <polygon points="26.6142,29.2322 34.2682,8.1757"/>
  <circle cx="26.6142" cy="29.2322" r="34.2682"/>
  <ellipse cx="26.6142" cy="29.2322" rx="34.2682" ry="8.1757"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="65mm" height="45mm" viewBox="0 0 65 45">
  <rect x="26.614" y="29.232" width="34.268" height="8.1757"/>
  <line x1="26.6142" y1="29.2322" x2="34.2682" y2="8.1757"/>
  <polyline points="26.6142,29.2322 34.2682,8.1757"/>
  <polygon points="26.6142,29.2322 34.2682,8.1757"/>
  <circle cx="26.6142" cy="29.2322" r="34.2682"/>
  <ellipse cx="26.6142" cy="29.2322" rx="34.2682" ry="8.1757"/>
</svg>

```
