## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,57|48,49|57,58]" attr[59,66|68,78|67,68|78,79]" open[0,80|1,4] text[80,81] open[81,85|82,83|83,84]/ text[85,91] attr[94,99|101,101|100,101|101,102]" open[91,104|92,93|102,103]/ attr[107,116|118,126|117,118|126,127]" open[104,128|105,106] text[128,129] close[129,133|131,132] close[133,139|135,138] end=139
```

## parses: tree

```
Document[0,139]
  childNodes: Element[0,139] name="svg" name[1,4] content[80,133] startTag[0,80] endTag[133,139]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,58] name="xmlns:p" value="urn:used" name[40,47] value[49,57]
    attributes[2]: Attribute[59,79] name="xmlns:q" value="urn:unused" name[59,66] value[68,78]
    childNodes[0]: Text[80,81] value="p"
    childNodes[1]: Element[81,85] name="g" selfClosing name[82,83] content[85,85] startTag[81,85]
    childNodes[2]: Text[85,91] value=":Thing"
    childNodes[3]: Element[91,104] name="g" selfClosing name[92,93] content[104,104] startTag[91,104]
      attributes: Attribute[94,102] name="class" name[94,99] value[101,101]
    childNodes[4]: Element[104,133] name="g" name[105,106] content[128,129] startTag[104,128] endTag[129,133]
      attributes: Attribute[107,127] name="xml:space" value="preserve" name[107,116] value[118,126]
      childNodes: Text[128,129] value=" "
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:used" xmlns:q="urn:unused">p<g/>:Thing<g class=""/><g xml:space="preserve"> </g></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"removeUnusedSvgNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:used">p:Thing<g xml:space="preserve"/></svg>
```
