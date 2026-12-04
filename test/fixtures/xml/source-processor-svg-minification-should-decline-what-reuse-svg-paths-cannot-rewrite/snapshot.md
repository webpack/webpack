## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,55|48,49|55,56]" attr[57,67|69,70|68,69|70,71]" open[40,73|41,45|71,72]/ attr[79,80|82,88|81,82|88,89]" attr[90,100|102,103|101,102|103,104]" open[73,106|74,78|104,105]/ attr[112,113|115,121|114,115|121,122]" attr[123,135|137,144|136,137|144,145]" open[106,147|107,111|145,146]/ attr[153,154|156,162|155,156|162,163]" attr[164,176|178,185|177,178|185,186]" open[147,188|148,152|186,187]/ attr[194,195|197,202|196,197|202,203]" open[188,205|189,193|203,204]/ attr[211,212|214,219|213,214|219,220]" open[205,222|206,210|220,221]/ attr[228,229|231,237|230,231|237,238]" open[222,240|223,227|238,239]/ attr[246,247|249,255|248,249|255,256]" open[240,258|241,245|256,257]/ close[258,264|260,263] end=264
```

## parses: tree

```
Document[0,264]
  childNodes: Element[0,264] name="svg" name[1,4] content[40,258] startTag[0,40] endTag[258,264]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,73] name="path" selfClosing name[41,45] content[73,73] startTag[40,73]
      attributes[0]: Attribute[46,56] name="d" value="M0 0h1" name[46,47] value[49,55]
      attributes[1]: Attribute[57,71] name="pathLength" value="x" name[57,67] value[69,70]
    childNodes[1]: Element[73,106] name="path" selfClosing name[74,78] content[106,106] startTag[73,106]
      attributes[0]: Attribute[79,89] name="d" value="M0 0h1" name[79,80] value[82,88]
      attributes[1]: Attribute[90,104] name="pathLength" value="x" name[90,100] value[102,103]
    childNodes[2]: Element[106,147] name="path" selfClosing name[107,111] content[147,147] startTag[106,147]
      attributes[0]: Attribute[112,122] name="d" value="M0 0h1" name[112,113] value[115,121]
      attributes[1]: Attribute[123,145] name="stroke-width" value="inherit" name[123,135] value[137,144]
    childNodes[3]: Element[147,188] name="path" selfClosing name[148,152] content[188,188] startTag[147,188]
      attributes[0]: Attribute[153,163] name="d" value="M0 0h1" name[153,154] value[156,162]
      attributes[1]: Attribute[164,186] name="stroke-width" value="inherit" name[164,176] value[178,185]
    childNodes[4]: Element[188,205] name="path" selfClosing name[189,193] content[205,205] startTag[188,205]
      attributes: Attribute[194,203] name="d" value="M0 0X" name[194,195] value[197,202]
    childNodes[5]: Element[205,222] name="path" selfClosing name[206,210] content[222,222] startTag[205,222]
      attributes: Attribute[211,220] name="d" value="M0 0X" name[211,212] value[214,219]
    childNodes[6]: Element[222,240] name="path" selfClosing name[223,227] content[240,240] startTag[222,240]
      attributes: Attribute[228,238] name="d" value="M0 0h2" name[228,229] value[231,237]
    childNodes[7]: Element[240,258] name="path" selfClosing name[241,245] content[258,258] startTag[240,258]
      attributes: Attribute[246,256] name="d" value="M0 0h2" name[246,247] value[249,255]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h1" pathLength="x"/><path d="M0 0h1" pathLength="x"/><path d="M0 0h1" stroke-width="inherit"/><path d="M0 0h1" stroke-width="inherit"/><path d="M0 0X"/><path d="M0 0X"/><path d="M0 0h2"/><path d="M0 0h2"/></svg>
```
