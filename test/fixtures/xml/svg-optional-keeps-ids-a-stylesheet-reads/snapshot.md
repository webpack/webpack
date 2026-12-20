## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,70] close[70,78|72,77] text[78,80] attr[86,88|90,96|89,90|96,97]" attr[98,99|101,107|100,101|107,108]" open[80,110|81,85|108,109]/ text[110,112] attr[118,123|125,126|124,125|126,127]" attr[128,134|136,137|135,136|137,138]" open[112,140|113,117|138,139]/ text[140,141] close[141,147|143,146] text[147,148] end=148
```

## parses: tree

```
Document[0,148]
  childNodes: Element[0,147] name="svg" name[1,4] content[40,141] startTag[0,40] endTag[141,147]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,78] name="style" name[43,48] content[49,70] startTag[42,49] endTag[70,78]
      childNodes: Text[49,70] value="#unused { fill: red }"
    childNodes[2]: Text[78,80] value="\n\t"
    childNodes[3]: Element[80,110] name="path" selfClosing name[81,85] content[110,110] startTag[80,110]
      attributes[0]: Attribute[86,97] name="id" value="unused" name[86,88] value[90,96]
      attributes[1]: Attribute[98,108] name="d" value="M0 0h1" name[98,99] value[101,107]
    childNodes[4]: Text[110,112] value="\n\t"
    childNodes[5]: Element[112,140] name="rect" selfClosing name[113,117] content[140,140] startTag[112,140]
      attributes[0]: Attribute[118,127] name="width" value="0" name[118,123] value[125,126]
      attributes[1]: Attribute[128,138] name="height" value="1" name[128,134] value[136,137]
    childNodes[6]: Text[140,141] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>#unused { fill: red }</style>
	<path id="unused" d="M0 0h1"/>
	<rect width="0" height="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>#unused { fill: red }</style><path id="unused" d="M0 0h1"/><rect width="0" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>#unused { fill: red }</style>
	<path id="unused" d="M0 0h1"/>
	<rect width="0" height="1"/>
</svg>

```
