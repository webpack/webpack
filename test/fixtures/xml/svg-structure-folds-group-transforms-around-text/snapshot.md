## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,52|54,62|53,54|62,63]" open[40,64|41,42] text[64,65] attr[71,76|78,79|77,78|79,80]" attr[81,87|89,90|88,89|90,91]" open[65,93|66,70|91,92]/ close[93,97|95,96] attr[100,109|111,119|110,111|119,120]" open[97,121|98,99] attr[127,132|134,135|133,134|135,136]" attr[137,143|145,146|144,145|146,147]" open[121,149|122,126|147,148]/ text[149,151] close[151,155|153,154] close[155,161|157,160] text[161,162] end=162
```

## parses: tree

```
Document[0,162]
  childNodes: Element[0,161] name="svg" name[1,4] content[40,155] startTag[0,40] endTag[155,161]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,97] name="g" name[41,42] content[64,93] startTag[40,64] endTag[93,97]
      attributes: Attribute[43,63] name="transform" value="scale(2)" name[43,52] value[54,62]
      childNodes[0]: Text[64,65] value="x"
      childNodes[1]: Element[65,93] name="rect" selfClosing name[66,70] content[93,93] startTag[65,93]
        attributes[0]: Attribute[71,80] name="width" value="1" name[71,76] value[78,79]
        attributes[1]: Attribute[81,91] name="height" value="1" name[81,87] value[89,90]
    childNodes[1]: Element[97,155] name="g" name[98,99] content[121,151] startTag[97,121] endTag[151,155]
      attributes: Attribute[100,120] name="transform" value="scale(3)" name[100,109] value[111,119]
      childNodes[0]: Element[121,149] name="rect" selfClosing name[122,126] content[149,149] startTag[121,149]
        attributes[0]: Attribute[127,136] name="width" value="1" name[127,132] value[134,135]
        attributes[1]: Attribute[137,147] name="height" value="1" name[137,143] value[145,146]
      childNodes[1]: Text[149,151] value="  "
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)">x<rect width="1" height="1"/></g><g transform="scale(3)"><rect width="1" height="1"/>  </g></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)">x<rect width="1" height="1"/></g><rect width="1" height="1" transform="scale(3)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(2)">x<rect width="1" height="1"/></g><g transform="scale(3)"><rect width="1" height="1"/>  </g></svg>

```
