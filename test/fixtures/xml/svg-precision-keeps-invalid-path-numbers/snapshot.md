## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[47,48|50,77|49,50|77,78]" open[41,80|42,46|78,79]/ text[80,81] attr[87,88|90,101|89,90|101,102]" open[81,104|82,86|102,103]/ text[104,105] attr[111,112|114,130|113,114|130,131]" open[105,133|106,110|131,132]/ text[133,134] attr[140,141|143,459|142,143|459,460]" open[134,462|135,139|460,461]/ text[462,463] attr[469,470|472,492|471,472|492,493]" open[463,495|464,468|493,494]/ text[495,496] close[496,502|498,501] text[502,503] end=503
```

## parses: tree

```
Document[0,503]
  childNodes: Element[0,502] name="svg" name[1,4] content[40,496] startTag[0,40] endTag[496,502]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,80] name="path" selfClosing name[42,46] content[80,80] startTag[41,80]
      attributes: Attribute[47,78] name="d" value="M0 0L10 0 10 10 1e999L0 10Z" name[47,48] value[50,77]
    childNodes[2]: Text[80,81] value="\n"
    childNodes[3]: Element[81,104] name="path" selfClosing name[82,86] content[104,104] startTag[81,104]
      attributes: Attribute[87,102] name="d" value="M0 0L,10 0Z" name[87,88] value[90,101]
    childNodes[4]: Text[104,105] value="\n"
    childNodes[5]: Element[105,133] name="path" selfClosing name[106,110] content[133,133] startTag[105,133]
      attributes: Attribute[111,131] name="d" value="M0,0L10,0,10,10Z" name[111,112] value[114,130]
    childNodes[6]: Text[133,134] value="\n"
    childNodes[7]: Element[134,462] name="path" selfClosing name[135,139] content[462,462] startTag[134,462]
      attributes: Attribute[140,460] name="d" value="M0 0L999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999 0" name[140,141] value[143,459]
    childNodes[8]: Text[462,463] value="\n"
    childNodes[9]: Element[463,495] name="path" selfClosing name[464,468] content[495,495] startTag[463,495]
      attributes: Attribute[469,493] name="d" value="M0 0C1e307 0 0 1 1 1" name[469,470] value[472,492]
    childNodes[10]: Text[495,496] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<path d="M0 0L10 0 10 10 1e999L0 10Z"/>
<path d="M0 0L,10 0Z"/>
<path d="M0,0L10,0,10,10Z"/>
<path d="M0 0L999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999 0"/>
<path d="M0 0C1e307 0 0 1 1 1"/>
</svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"svgPrecision":3}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L10 0 10 10 1e999L0 10Z"/><path d="M0 0L,10 0Z"/><path d="m0 0h10v10"/><path d="M0 0H999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999"/><path d="M0 0C1e307 0 0 1 1 1"/></svg>
```
