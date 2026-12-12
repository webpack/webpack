## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[50,52|54,58|53,54|58,59]" attr[60,62|64,65|63,64|65,66]" open[41,68|42,49|66,67]/ text[68,69] attr[78,80|82,83|81,82|83,84]" attr[85,87|89,93|88,89|93,94]" open[69,96|70,77|94,95]/ text[96,97] attr[106,108|110,114|109,110|114,115]" attr[116,118|120,124|119,120|124,125]" open[97,127|98,105|125,126]/ text[127,128] attr[137,139|141,145|140,141|145,146]" attr[147,149|151,153|150,151|153,154]" open[128,156|129,136|154,155]/ text[156,157] attr[166,168|170,174|169,170|174,175]" attr[176,178|180,181|179,180|181,182]" open[157,184|158,165|182,183]/ text[184,185] close[185,191|187,190] text[191,192] end=192
```

## parses: tree

```
Document[0,192]
  childNodes: Element[0,191] name="svg" name[1,4] content[40,185] startTag[0,40] endTag[185,191]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,68] name="ellipse" selfClosing name[42,49] content[68,68] startTag[41,68]
      attributes[0]: Attribute[50,59] name="rx" value="auto" name[50,52] value[54,58]
      attributes[1]: Attribute[60,66] name="ry" value="5" name[60,62] value[64,65]
    childNodes[2]: Text[68,69] value="\n"
    childNodes[3]: Element[69,96] name="ellipse" selfClosing name[70,77] content[96,96] startTag[69,96]
      attributes[0]: Attribute[78,84] name="rx" value="5" name[78,80] value[82,83]
      attributes[1]: Attribute[85,94] name="ry" value="AUTO" name[85,87] value[89,93]
    childNodes[4]: Text[96,97] value="\n"
    childNodes[5]: Element[97,127] name="ellipse" selfClosing name[98,105] content[127,127] startTag[97,127]
      attributes[0]: Attribute[106,115] name="rx" value="auto" name[106,108] value[110,114]
      attributes[1]: Attribute[116,125] name="ry" value="auto" name[116,118] value[120,124]
    childNodes[6]: Text[127,128] value="\n"
    childNodes[7]: Element[128,156] name="ellipse" selfClosing name[129,136] content[156,156] startTag[128,156]
      attributes[0]: Attribute[137,146] name="rx" value="auto" name[137,139] value[141,145]
      attributes[1]: Attribute[147,154] name="ry" value="5%" name[147,149] value[151,153]
    childNodes[8]: Text[156,157] value="\n"
    childNodes[9]: Element[157,184] name="ellipse" selfClosing name[158,165] content[184,184] startTag[157,184]
      attributes[0]: Attribute[166,175] name="rx" value="auto" name[166,168] value[170,174]
      attributes[1]: Attribute[176,182] name="ry" value="0" name[176,178] value[180,181]
    childNodes[10]: Text[184,185] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<ellipse rx="auto" ry="5"/>
<ellipse rx="5" ry="AUTO"/>
<ellipse rx="auto" ry="auto"/>
<ellipse rx="auto" ry="5%"/>
<ellipse rx="auto" ry="0"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="5"/><circle r="5"/><ellipse rx="auto" ry="auto"/><ellipse rx="auto" ry="5%"/><ellipse rx="auto" ry="0"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<ellipse rx="auto" ry="5"/>
<ellipse rx="5" ry="AUTO"/>
<ellipse rx="auto" ry="auto"/>
<ellipse rx="auto" ry="5%"/>
<ellipse rx="auto" ry="0"/>
</svg>

```
