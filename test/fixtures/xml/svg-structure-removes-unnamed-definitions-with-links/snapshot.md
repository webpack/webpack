## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,48|41,47] open[48,52|49,50|50,51]/ attr[57,61|63,65|62,63|65,66]" open[52,68|53,56|66,67]/ close[68,77|70,76] attr[83,85|87,88|86,87|88,89]" attr[90,91|93,99|92,93|99,100]" open[77,102|78,82|100,101]/ close[102,108|104,107] text[108,109] end=109
```

## parses: tree

```
Document[0,109]
  childNodes: Element[0,108] name="svg" name[1,4] content[40,102] startTag[0,40] endTag[102,108]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,77] name="marker" name[41,47] content[48,68] startTag[40,48] endTag[68,77]
      childNodes[0]: Element[48,52] name="a" selfClosing name[49,50] content[52,52] startTag[48,52]
      childNodes[1]: Element[52,68] name="use" selfClosing name[53,56] content[68,68] startTag[52,68]
        attributes: Attribute[57,66] name="href" value="#p" name[57,61] value[63,65]
    childNodes[1]: Element[77,102] name="path" selfClosing name[78,82] content[102,102] startTag[77,102]
      attributes[0]: Attribute[83,89] name="id" value="p" name[83,85] value[87,88]
      attributes[1]: Attribute[90,100] name="d" value="M0 0h1" name[90,91] value[93,99]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker><a/><use href="#p"/></marker><path id="p" d="M0 0h1"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker><use href="#p"/></marker><path id="p" d="M0 0h1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><marker><a/><use href="#p"/></marker><path id="p" d="M0 0h1"/></svg>

```
