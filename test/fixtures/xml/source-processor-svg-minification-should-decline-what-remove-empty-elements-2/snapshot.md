## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,53|55,60|54,55|60,61]" open[40,62|41,45] attr[65,72|74,75|73,74|75,76]" open[62,78|63,64|76,77]/ close[78,85|80,84] attr[88,90|92,93|91,92|93,94]" open[85,96|86,87|94,95]/ attr[99,103|105,108|104,105|108,109]" open[96,110|97,98] attr[116,117|119,123|118,119|123,124]" open[110,126|111,115|124,125]/ attr[129,136|138,139|137,138|139,140]" open[126,142|127,128|140,141]/ close[142,146|144,145] close[146,152|148,151] end=152
```

## parses: tree

```
Document[0,152]
  childNodes: Element[0,152] name="svg" name[1,4] content[40,146] startTag[0,40] endTag[146,152]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,85] name="defs" name[41,45] content[62,78] startTag[40,62] endTag[78,85]
      attributes: Attribute[46,61] name="xmlns:x" value="urn:x" name[46,53] value[55,60]
      childNodes: Element[62,78] name="g" selfClosing name[63,64] content[78,78] startTag[62,78]
        attributes: Attribute[65,76] name="opacity" value="1" name[65,72] value[74,75]
    childNodes[1]: Element[85,96] name="g" selfClosing name[86,87] content[96,96] startTag[85,96]
      attributes: Attribute[88,94] name="id" value="k" name[88,90] value[92,93]
    childNodes[2]: Element[96,146] name="g" name[97,98] content[110,142] startTag[96,110] endTag[142,146]
      attributes: Attribute[99,109] name="fill" value="red" name[99,103] value[105,108]
      childNodes[0]: Element[110,126] name="path" selfClosing name[111,115] content[126,126] startTag[110,126]
        attributes: Attribute[116,124] name="d" value="M0 0" name[116,117] value[119,123]
      childNodes[1]: Element[126,142] name="g" selfClosing name[127,128] content[142,142] startTag[126,142]
        attributes: Attribute[129,140] name="opacity" value="1" name[129,136] value[138,139]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs xmlns:x="urn:x"><g opacity="1"/></defs><g id="k"/><g fill="red"><path d="M0 0"/><g opacity="1"/></g></svg>
```

## prints {"mode":"minify","removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g id="k"/><path d="M0 0" fill="red"/></svg>
```
