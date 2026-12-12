## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,79|50,51|79,80]" attr[81,88|90,104|89,90|104,105]" open[0,106|1,4] text[106,109] open[109,115|110,114] text[115,120] attr[136,138|140,141|139,140|141,142]" attr[143,145|147,153|146,147|153,154]" attr[155,157|159,164|158,159|164,165]" attr[166,168|170,176|169,170|176,177]" attr[178,180|182,187|181,182|187,188]" attr[189,202|204,218|203,204|218,219]" open[120,220|121,135] text[220,227] attr[233,239|241,242|240,241|242,243]" attr[244,254|256,263|255,256|263,264]" open[227,266|228,232|264,265]/ text[266,273] attr[279,285|287,288|286,287|288,289]" attr[290,300|302,309|301,302|309,310]" open[273,312|274,278|310,311]/ text[312,317] close[317,334|319,333] text[334,339] attr[355,357|359,360|358,359|360,361]" attr[362,364|366,372|365,366|372,373]" attr[374,376|378,383|377,378|383,384]" attr[385,387|389,395|388,389|395,396]" attr[397,399|401,406|400,401|406,407]" attr[408,416|418,420|417,418|420,421]" open[339,423|340,354|421,422]/ text[423,426] close[426,433|428,432] text[433,434] close[434,440|436,439] text[440,441] end=441
```

## parses: tree

```
Document[0,441]
  childNodes: Element[0,440] name="svg" name[1,4] content[106,434] startTag[0,106] endTag[434,440]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,80] name="xmlns:uwu" value="http://www.w3.org/1999/xlink" name[40,49] value[51,79]
    attributes[2]: Attribute[81,105] name="viewBox" value="0 0 348.61 100" name[81,88] value[90,104]
    childNodes[0]: Text[106,109] value="\n  "
    childNodes[1]: Element[109,433] name="defs" name[110,114] content[115,426] startTag[109,115] endTag[426,433]
      childNodes[0]: Text[115,120] value="\n    "
      childNodes[1]: Element[120,334] name="linearGradient" name[121,135] content[220,317] startTag[120,220] endTag[317,334]
        attributes[0]: Attribute[136,142] name="id" value="a" name[136,138] value[140,141]
        attributes[1]: Attribute[143,154] name="x1" value="263.36" name[143,145] value[147,153]
        attributes[2]: Attribute[155,165] name="y1" value="14.74" name[155,157] value[159,164]
        attributes[3]: Attribute[166,177] name="x2" value="333.47" name[166,168] value[170,176]
        attributes[4]: Attribute[178,188] name="y2" value="84.85" name[178,180] value[182,187]
        attributes[5]: Attribute[189,219] name="gradientUnits" value="userSpaceOnUse" name[189,202] value[204,218]
        childNodes[0]: Text[220,227] value="\n      "
        childNodes[1]: Element[227,266] name="stop" selfClosing name[228,232] content[266,266] startTag[227,266]
          attributes[0]: Attribute[233,243] name="offset" value="0" name[233,239] value[241,242]
          attributes[1]: Attribute[244,264] name="stop-color" value="#45afe4" name[244,254] value[256,263]
        childNodes[2]: Text[266,273] value="\n      "
        childNodes[3]: Element[273,312] name="stop" selfClosing name[274,278] content[312,312] startTag[273,312]
          attributes[0]: Attribute[279,289] name="offset" value="1" name[279,285] value[287,288]
          attributes[1]: Attribute[290,310] name="stop-color" value="#364f9e" name[290,300] value[302,309]
        childNodes[4]: Text[312,317] value="\n    "
      childNodes[2]: Text[334,339] value="\n    "
      childNodes[3]: Element[339,423] name="linearGradient" selfClosing name[340,354] content[423,423] startTag[339,423]
        attributes[0]: Attribute[355,361] name="id" value="b" name[355,357] value[359,360]
        attributes[1]: Attribute[362,373] name="x1" value="262.64" name[362,364] value[366,372]
        attributes[2]: Attribute[374,384] name="y1" value="15.46" name[374,376] value[378,383]
        attributes[3]: Attribute[385,396] name="x2" value="332.75" name[385,387] value[389,395]
        attributes[4]: Attribute[397,407] name="y2" value="85.57" name[397,399] value[401,406]
        attributes[5]: Attribute[408,421] name="uwu:href" value="#a" name[408,416] value[418,420]
      childNodes[4]: Text[423,426] value="\n  "
    childNodes[2]: Text[433,434] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"
  viewBox="0 0 348.61 100"
>
  <defs>
    <linearGradient
  id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85"
  gradientUnits="userSpaceOnUse"
>
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient
  id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" uwu:href="#a"
/>
  </defs>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 348.61 100" xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink"><linearGradient id="a" x1="263.36" x2="333.47" y1="14.74" y2="84.85" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#45afe4"/><stop offset="1" stop-color="#364f9e"/></linearGradient><linearGradient id="b" x1="262.64" x2="332.75" y1="15.46" y2="85.57" uwu:href="#a"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 348.61 100">
  <defs>
    <linearGradient id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" uwu:href="#a"/>
  </defs>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:uwu="http://www.w3.org/1999/xlink" viewBox="0 0 348.61 100">
  <defs>
    <linearGradient id="a" x1="263.36" y1="14.74" x2="333.47" y2="84.85" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#45afe4"/>
      <stop offset="1" stop-color="#364f9e"/>
    </linearGradient>
    <linearGradient id="b" x1="262.64" y1="15.46" x2="332.75" y2="85.57" uwu:href="#a"/>
  </defs>
</svg>

```
