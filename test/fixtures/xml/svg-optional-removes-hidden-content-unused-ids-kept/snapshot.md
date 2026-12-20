## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,50|52,53|51,52|53,54]" attr[55,56|58,64|57,58|64,65]" open[42,67|43,47|65,66]/ text[67,69] attr[74,78|80,82|79,80|82,83]" open[69,85|70,73|83,84]/ text[85,87] attr[90,92|94,100|93,94|100,101]" open[87,102|88,89] attr[108,113|115,116|114,115|116,117]" attr[118,124|126,127|125,126|127,128]" open[102,130|103,107|128,129]/ close[130,134|132,133] text[134,135] close[135,141|137,140] text[141,142] end=142
```

## parses: tree

```
Document[0,142]
  childNodes: Element[0,141] name="svg" name[1,4] content[40,135] startTag[0,40] endTag[135,141]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,67] name="path" selfClosing name[43,47] content[67,67] startTag[42,67]
      attributes[0]: Attribute[48,54] name="id" value="p" name[48,50] value[52,53]
      attributes[1]: Attribute[55,65] name="d" value="M0 0h1" name[55,56] value[58,64]
    childNodes[2]: Text[67,69] value="\n\t"
    childNodes[3]: Element[69,85] name="use" selfClosing name[70,73] content[85,85] startTag[69,85]
      attributes: Attribute[74,83] name="href" value="#p" name[74,78] value[80,82]
    childNodes[4]: Text[85,87] value="\n\t"
    childNodes[5]: Element[87,134] name="g" name[88,89] content[102,130] startTag[87,102] endTag[130,134]
      attributes: Attribute[90,101] name="id" value="unused" name[90,92] value[94,100]
      childNodes: Element[102,130] name="rect" selfClosing name[103,107] content[130,130] startTag[102,130]
        attributes[0]: Attribute[108,117] name="width" value="0" name[108,113] value[115,116]
        attributes[1]: Attribute[118,128] name="height" value="1" name[118,124] value[126,127]
    childNodes[6]: Text[134,135] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path id="p" d="M0 0h1"/>
	<use href="#p"/>
	<g id="unused"><rect width="0" height="1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="a" d="M0 0h1"/><use href="#a"/><g/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path id="p" d="M0 0h1"/>
	<use href="#p"/>
	<g id="unused"><rect width="0" height="1"/></g>
</svg>

```
