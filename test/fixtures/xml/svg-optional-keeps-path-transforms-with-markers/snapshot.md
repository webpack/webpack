## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] open[41,47|42,46] attr[55,57|59,60|58,59|60,61]" open[47,62|48,54] attr[68,69|71,77|70,71|77,78]" open[62,80|63,67|78,79]/ close[80,89|82,88] close[89,96|91,95] text[96,97] attr[103,104|106,113|105,106|113,114]" attr[115,124|126,134|125,126|134,135]" open[97,137|98,102|135,136]/ text[137,138] close[138,144|140,143] text[144,145] end=145
```

## parses: tree

```
Document[0,145]
  childNodes: Element[0,144] name="svg" name[1,4] content[40,138] startTag[0,40] endTag[138,144]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,96] name="defs" name[42,46] content[47,89] startTag[41,47] endTag[89,96]
      childNodes: Element[47,89] name="marker" name[48,54] content[62,80] startTag[47,62] endTag[80,89]
        attributes: Attribute[55,61] name="id" value="m" name[55,57] value[59,60]
        childNodes: Element[62,80] name="path" selfClosing name[63,67] content[80,80] startTag[62,80]
          attributes: Attribute[68,78] name="d" value="M0 0h1" name[68,69] value[71,77]
    childNodes[2]: Text[96,97] value="\n"
    childNodes[3]: Element[97,137] name="path" selfClosing name[98,102] content[137,137] startTag[97,137]
      attributes[0]: Attribute[103,114] name="d" value="M0 0h10" name[103,104] value[106,113]
      attributes[1]: Attribute[115,135] name="transform" value="scale(2)" name[115,124] value[126,134]
    childNodes[4]: Text[137,138] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs><marker id="m"><path d="M0 0h1"/></marker></defs>
<path d="M0 0h10" transform="scale(2)"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"applySvgTransforms":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><marker id="m"><path d="M0 0h1"/></marker></defs><path d="M0 0h10" transform="scale(2)"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"applySvgTransforms":true,"svgPrecision":1}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><marker id="m"><path d="M0 0h1"/></marker></defs><path d="M0 0h10" transform="scale(2)"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"applySvgTransforms":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><marker id="m"><path d="M0 0h1"/></marker></defs><path d="M0 0h10" transform="scale(2)"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs><marker id="m"><path d="M0 0h1"/></marker></defs>
<path d="M0 0h10" transform="scale(2)"/>
</svg>

```
