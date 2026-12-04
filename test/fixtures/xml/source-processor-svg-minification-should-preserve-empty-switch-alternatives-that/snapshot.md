## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,75|48,49|75,76]" open[0,77|1,4] open[77,85|78,84] open[85,89|86,87|87,88]/ attr[95,100|102,104|101,102|104,105]" attr[106,112|114,116|113,114|116,117]" open[89,119|90,94|117,118]/ close[119,128|121,127] open[128,138|129,137] open[138,147|139,145|145,146]/ attr[155,160|162,164|161,162|164,165]" attr[166,172|174,176|173,174|176,177]" open[147,179|148,154|177,178]/ close[179,190|181,189] close[190,196|192,195] end=196
```

## parses: tree

```
Document[0,196]
  childNodes: Element[0,196] name="svg" name[1,4] content[77,190] startTag[0,77] endTag[190,196]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,76] name="xmlns:s" value="http://www.w3.org/2000/svg" name[40,47] value[49,75]
    childNodes[0]: Element[77,128] name="switch" name[78,84] content[85,119] startTag[77,85] endTag[119,128]
      childNodes[0]: Element[85,89] name="g" selfClosing name[86,87] content[89,89] startTag[85,89]
      childNodes[1]: Element[89,119] name="rect" selfClosing name[90,94] content[119,119] startTag[89,119]
        attributes[0]: Attribute[95,105] name="width" value="10" name[95,100] value[102,104]
        attributes[1]: Attribute[106,117] name="height" value="10" name[106,112] value[114,116]
    childNodes[1]: Element[128,190] name="s:switch" name[129,137] content[138,179] startTag[128,138] endTag[179,190]
      childNodes[0]: Element[138,147] name="s:defs" selfClosing name[139,145] content[147,147] startTag[138,147]
      childNodes[1]: Element[147,179] name="s:rect" selfClosing name[148,154] content[179,179] startTag[147,179]
        attributes[0]: Attribute[155,165] name="width" value="10" name[155,160] value[162,164]
        attributes[1]: Attribute[166,177] name="height" value="10" name[166,172] value[174,176]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:s="http://www.w3.org/2000/svg"><switch><g/><rect width="10" height="10"/></switch><s:switch><s:defs/><s:rect width="10" height="10"/></s:switch></svg>
```
