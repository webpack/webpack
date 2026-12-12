## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,50|46,47|50,51]" attr[52,58|60,62|59,60|62,63]" open[0,64|1,4] text[64,65] attr[71,72|74,75|73,74|75,76]" attr[77,82|84,86|83,84|86,87]" attr[88,94|96,98|95,96|98,99]" attr[100,107|109,110|108,109|110,111]" attr[112,117|119,182|118,119|182,183]" open[65,185|66,70|183,184]/ text[185,186] attr[192,193|195,223|194,195|223,224]" attr[225,234|236,252|235,236|252,253]" open[186,255|187,191|253,254]/ text[255,256] close[256,262|258,261] text[262,263] end=263
```

## parses: tree

```
Document[0,263]
  childNodes: Element[0,262] name="svg" name[1,4] content[64,256] startTag[0,64] endTag[256,262]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,51] name="width" value="100" name[40,45] value[47,50]
    attributes[2]: Attribute[52,63] name="height" value="40" name[52,58] value[60,62]
    childNodes[0]: Text[64,65] value="\n"
    childNodes[1]: Element[65,185] name="rect" selfClosing name[66,70] content[185,185] startTag[65,185]
      attributes[0]: Attribute[71,76] name="x" value="0" name[71,72] value[74,75]
      attributes[1]: Attribute[77,87] name="width" value="10" name[77,82] value[84,86]
      attributes[2]: Attribute[88,99] name="height" value="10" name[88,94] value[96,98]
      attributes[3]: Attribute[100,111] name="opacity" value="1" name[100,107] value[109,110]
      attributes[4]: Attribute[112,183] name="style" value="x:attr(x px,10px);opacity:attr(opacity type(<number>),.2)" name[112,117] value[119,182]
    childNodes[2]: Text[185,186] value="\n"
    childNodes[3]: Element[186,255] name="path" selfClosing name[187,191] content[255,255] startTag[186,255]
      attributes[0]: Attribute[192,224] name="d" value="M000.00 000.00L010.00 000.00" name[192,193] value[195,223]
      attributes[1]: Attribute[225,253] name="transform" value="translate(00 00)" name[225,234] value[236,252]
    childNodes[4]: Text[255,256] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="40">
<rect
  x="0" width="10" height="10" opacity="1"
  style="x:attr(x px,10px);opacity:attr(opacity type(&lt;number&gt;),.2)"
/>
<path d="M000.00 000.00L010.00 000.00" transform="translate(00 00)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="40">
<rect x="0" width="10" height="10" opacity="1" style="x:attr(x px,10px);opacity:attr(opacity type(&lt;number>),.2)"/>
<path d="M000.00 000.00L010.00 000.00" transform="translate(00 00)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="40">
<rect x="0" width="10" height="10" opacity="1" style="x:attr(x px,10px);opacity:attr(opacity type(&lt;number&gt;),.2)"/>
<path d="M000.00 000.00L010.00 000.00" transform="translate(00 00)"/>
</svg>

```
