## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,68] close[68,76|70,75] attr[79,86|88,90|87,88|90,91]" open[76,92|77,78] attr[95,102|104,106|103,104|106,107]" attr[108,117|119,132|118,119|132,133]" open[92,134|93,94] attr[140,145|147,148|146,147|148,149]" attr[150,155|157,159|156,157|159,160]" attr[161,167|169,171|168,169|171,172]" open[134,174|135,139|172,173]/ close[174,178|176,177] attr[181,188|190,192|189,190|192,193]" attr[194,203|205,218|204,205|218,219]" open[178,220|179,180] attr[228,229|231,232|230,231|232,233]" open[220,235|221,227|233,234]/ close[235,239|237,238] close[239,243|241,242] close[243,249|245,248] text[249,250] end=250
```

## parses: tree

```
Document[0,250]
  childNodes: Element[0,249] name="svg" name[1,4] content[40,243] startTag[0,40] endTag[243,249]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,76] name="style" name[41,46] content[47,68] startTag[40,47] endTag[68,76]
      childNodes: Text[47,68] value=".i{transform:inherit}"
    childNodes[1]: Element[76,243] name="g" name[77,78] content[92,239] startTag[76,92] endTag[239,243]
      attributes: Attribute[79,91] name="opacity" value=".8" name[79,86] value[88,90]
      childNodes[0]: Element[92,178] name="g" name[93,94] content[134,174] startTag[92,134] endTag[174,178]
        attributes[0]: Attribute[95,107] name="opacity" value=".5" name[95,102] value[104,106]
        attributes[1]: Attribute[108,133] name="transform" value="translate(10)" name[108,117] value[119,132]
        childNodes: Element[134,174] name="rect" selfClosing name[135,139] content[174,174] startTag[134,174]
          attributes[0]: Attribute[140,149] name="class" value="i" name[140,145] value[147,148]
          attributes[1]: Attribute[150,160] name="width" value="10" name[150,155] value[157,159]
          attributes[2]: Attribute[161,172] name="height" value="10" name[161,167] value[169,171]
      childNodes[1]: Element[178,239] name="g" name[179,180] content[220,235] startTag[178,220] endTag[235,239]
        attributes[0]: Attribute[181,193] name="opacity" value=".6" name[181,188] value[190,192]
        attributes[1]: Attribute[194,219] name="transform" value="translate(10)" name[194,203] value[205,218]
        childNodes: Element[220,235] name="circle" selfClosing name[221,227] content[235,235] startTag[220,235]
          attributes: Attribute[228,233] name="r" value="5" name[228,229] value[231,232]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.i{transform:inherit}</style><g opacity=".8"><g opacity=".5" transform="translate(10)"><rect class="i" width="10" height="10"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.i{transform:inherit}</style><g opacity=".8"><g opacity=".5" transform="translate(10)"><rect class="i" width="10" height="10"/></g><g opacity=".6" transform="translate(10)"><circle r="5"/></g></g></svg>
```
