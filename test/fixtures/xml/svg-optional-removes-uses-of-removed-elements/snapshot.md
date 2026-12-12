## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] attr[49,51|53,54|52,53|54,55]" open[46,56|47,48] attr[62,64|66,67|65,66|67,68]" open[56,70|57,61|68,69]/ close[70,74|72,73] attr[80,82|84,85|83,84|85,86]" open[74,88|75,79|86,87]/ close[88,95|90,94] attr[100,104|106,108|105,106|108,109]" open[95,111|96,99|109,110]/ attr[116,120|122,124|121,122|124,125]" open[111,127|112,115|125,126]/ close[127,133|129,132] text[133,134] end=134
```

## parses: tree

```
Document[0,134]
  childNodes: Element[0,133] name="svg" name[1,4] content[40,127] startTag[0,40] endTag[127,133]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,95] name="defs" name[41,45] content[46,88] startTag[40,46] endTag[88,95]
      childNodes[0]: Element[46,74] name="g" name[47,48] content[56,70] startTag[46,56] endTag[70,74]
        attributes: Attribute[49,55] name="id" value="g" name[49,51] value[53,54]
        childNodes: Element[56,70] name="rect" selfClosing name[57,61] content[70,70] startTag[56,70]
          attributes: Attribute[62,68] name="id" value="x" name[62,64] value[66,67]
      childNodes[1]: Element[74,88] name="rect" selfClosing name[75,79] content[88,88] startTag[74,88]
        attributes: Attribute[80,86] name="id" value="y" name[80,82] value[84,85]
    childNodes[1]: Element[95,111] name="use" selfClosing name[96,99] content[111,111] startTag[95,111]
      attributes: Attribute[100,109] name="href" value="#g" name[100,104] value[106,108]
    childNodes[2]: Element[111,127] name="use" selfClosing name[112,115] content[127,127] startTag[111,127]
      attributes: Attribute[116,125] name="href" value="#y" name[116,120] value[122,124]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><g id="g"><rect id="x"/></g><rect id="y"/></defs><use href="#g"/><use href="#y"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true,"removeSvgElements":{"id":["x","y"]}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><g id="g"/></defs></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><g id="g"><rect id="x"/></g><rect id="y"/></defs><use href="#g"/><use href="#y"/></svg>

```
