## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,67] close[67,75|69,74] text[75,77] open[77,80|78,79] attr[86,88|90,96|89,90|96,97]" attr[98,99|101,107|100,101|107,108]" open[80,110|81,85|108,109]/ close[110,114|112,113] text[114,115] close[115,121|117,120] text[121,122] end=122
```

## parses: tree

```
Document[0,122]
  childNodes: Element[0,121] name="svg" name[1,4] content[40,115] startTag[0,40] endTag[115,121]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,75] name="style" name[43,48] content[49,67] startTag[42,49] endTag[67,75]
      childNodes: Text[49,67] value="rect { fill: red }"
    childNodes[2]: Text[75,77] value="\n\t"
    childNodes[3]: Element[77,114] name="g" name[78,79] content[80,110] startTag[77,80] endTag[110,114]
      childNodes: Element[80,110] name="path" selfClosing name[81,85] content[110,110] startTag[80,110]
        attributes[0]: Attribute[86,97] name="id" value="unused" name[86,88] value[90,96]
        attributes[1]: Attribute[98,108] name="d" value="M0 0h1" name[98,99] value[101,107]
    childNodes[4]: Text[114,115] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>rect { fill: red }</style>
	<g><path id="unused" d="M0 0h1"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect { fill: red }</style><g><path id="unused" d="M0 0h1"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>rect { fill: red }</style>
	<g><path id="unused" d="M0 0h1"/></g>
</svg>

```
