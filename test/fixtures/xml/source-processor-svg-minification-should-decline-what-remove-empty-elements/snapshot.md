## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,50|52,57|51,52|57,58]" open[40,59|41,42] attr[65,66|68,72|67,68|72,73]" open[59,75|60,64|73,74]/ close[75,79|77,78] attr[82,87|89,90|88,89|90,91]" open[79,92|80,81] attr[98,99|101,105|100,101|105,106]" open[92,108|93,97|106,107]/ close[108,112|110,111] open[112,116|113,114|114,115]/ close[116,122|118,121] end=122
```

## parses: tree

```
Document[0,122]
  childNodes: Element[0,122] name="svg" name[1,4] content[40,116] startTag[0,40] endTag[116,122]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,79] name="g" name[41,42] content[59,75] startTag[40,59] endTag[75,79]
      attributes: Attribute[43,58] name="xmlns:x" value="urn:x" name[43,50] value[52,57]
      childNodes: Element[59,75] name="path" selfClosing name[60,64] content[75,75] startTag[59,75]
        attributes: Attribute[65,73] name="d" value="M0 0" name[65,66] value[68,72]
    childNodes[1]: Element[79,112] name="g" name[80,81] content[92,108] startTag[79,92] endTag[108,112]
      attributes: Attribute[82,91] name="class" value="a" name[82,87] value[89,90]
      childNodes: Element[92,108] name="path" selfClosing name[93,97] content[108,108] startTag[92,108]
        attributes: Attribute[98,106] name="d" value="M0 0" name[98,99] value[101,105]
    childNodes[2]: Element[112,116] name="g" selfClosing name[113,114] content[116,116] startTag[112,116]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g xmlns:x="urn:x"><path d="M0 0"/></g><g class="a"><path d="M0 0"/></g><g/></svg>
```

## prints {"mode":"minify","removeEmptyElements":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g xmlns:x="urn:x"><path d="M0 0"/></g><g class="a"><path d="M0 0"/></g></svg>
```
