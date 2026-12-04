## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,52|54,67|53,54|67,68]" open[40,69|41,42] attr[75,80|82,83|81,82|83,84]" attr[85,91|93,94|92,93|94,95]" attr[96,105|107,117|106,107|117,118]" attr[119,135|137,140|136,137|140,141]" open[69,143|70,74|141,142]/ close[143,147|145,146] attr[150,159|161,174|160,161|174,175]" open[147,176|148,149] attr[182,187|189,190|188,189|190,191]" attr[192,198|200,201|199,200|201,202]" attr[203,216|218,226|217,218|226,227]" open[176,229|177,181|227,228]/ close[229,233|231,232] close[233,239|235,238] text[239,240] end=240
```

## parses: tree

```
Document[0,240]
  childNodes: Element[0,239] name="svg" name[1,4] content[40,233] startTag[0,40] endTag[233,239]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,147] name="g" name[41,42] content[69,143] startTag[40,69] endTag[143,147]
      attributes: Attribute[43,68] name="transform" value="translate(10)" name[43,52] value[54,67]
      childNodes: Element[69,143] name="rect" selfClosing name[70,74] content[143,143] startTag[69,143]
        attributes[0]: Attribute[75,84] name="width" value="1" name[75,80] value[82,83]
        attributes[1]: Attribute[85,95] name="height" value="1" name[85,91] value[93,94]
        attributes[2]: Attribute[96,118] name="transform" value="rotate(45)" name[96,105] value[107,117]
        attributes[3]: Attribute[119,141] name="transform-origin" value="5 5" name[119,135] value[137,140]
    childNodes[1]: Element[147,233] name="g" name[148,149] content[176,229] startTag[147,176] endTag[229,233]
      attributes: Attribute[150,175] name="transform" value="translate(10)" name[150,159] value[161,174]
      childNodes: Element[176,229] name="rect" selfClosing name[177,181] content[229,229] startTag[176,229]
        attributes[0]: Attribute[182,191] name="width" value="1" name[182,187] value[189,190]
        attributes[1]: Attribute[192,202] name="height" value="1" name[192,198] value[200,201]
        attributes[2]: Attribute[203,227] name="transform-box" value="fill-box" name[203,216] value[218,226]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(10)"><rect width="1" height="1" transform="rotate(45)" transform-origin="5 5"/></g><g transform="translate(10)"><rect width="1" height="1" transform-box="fill-box"/></g></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="translate(10)"><rect width="1" height="1" transform="rotate(45)" transform-origin="5 5"/></g><g transform="translate(10)"><rect width="1" height="1" transform-box="fill-box"/></g></svg>
```
