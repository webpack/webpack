## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,59|48,49|59,60]" attr[61,63|65,67|64,65|67,68]" attr[69,75|77,84|76,77|84,85]" open[40,86|41,45] text[86,87] attr[94,96|98,141|97,98|141,142]" open[87,143|88,93] text[143,145] close[145,153|147,152] close[153,160|155,159] open[160,168|161,167] attr[184,196|198,199|197,198|199,200]" open[168,202|169,183|200,201]/ attr[217,223|225,231|224,225|231,232]" open[202,234|203,216|232,233]/ close[234,243|236,242] attr[249,255|257,260|256,257|260,261]" open[243,263|244,248|261,262]/ close[263,269|265,268] end=269
```

## parses: tree

```
Document[0,269]
  childNodes: Element[0,269] name="svg" name[1,4] content[40,263] startTag[0,40] endTag[263,269]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,160] name="text" name[41,45] content[86,153] startTag[40,86] endTag[153,160]
      attributes[0]: Attribute[46,60] name="x" value="1.5 2em 3%" name[46,47] value[49,59]
      attributes[1]: Attribute[61,68] name="dy" value=".5" name[61,63] value[65,67]
      attributes[2]: Attribute[69,85] name="rotate" value="0 90 -0" name[69,75] value[77,84]
      childNodes[0]: Text[86,87] value="A"
      childNodes[1]: Element[87,153] name="tspan" name[88,93] content[143,145] startTag[87,143] endTag[145,153]
        attributes: Attribute[94,142] name="dx" value="9007199254740993 .123456789123456789 1e-400" name[94,96] value[98,141]
        childNodes: Text[143,145] value="BC"
    childNodes[1]: Element[160,243] name="filter" name[161,167] content[168,234] startTag[160,168] endTag[234,243]
      childNodes[0]: Element[168,202] name="feGaussianBlur" selfClosing name[169,183] content[202,202] startTag[168,202]
        attributes: Attribute[184,200] name="stdDeviation" value="2" name[184,196] value[198,199]
      childNodes[1]: Element[202,234] name="feColorMatrix" selfClosing name[203,216] content[234,234] startTag[202,234]
        attributes: Attribute[217,232] name="values" value="1 0 -0" name[217,223] value[225,231]
    childNodes[2]: Element[243,263] name="stop" selfClosing name[244,248] content[263,263] startTag[243,263]
      attributes: Attribute[249,261] name="offset" value="50%" name[249,255] value[257,260]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><text x="1.5 2em 3%" dy=".5" rotate="0 90 -0">A<tspan dx="9007199254740993 .123456789123456789 1e-400">BC</tspan></text><filter><feGaussianBlur stdDeviation="2"/><feColorMatrix values="1 0 -0"/></filter><stop offset="50%"/></svg>
```
