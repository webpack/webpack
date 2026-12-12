## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[50,51|53,54|52,53|54,55]" open[42,57|43,49|55,56]/ text[57,59] attr[64,68|70,78|69,70|78,79]" attr[80,93|95,96|94,95|96,97]" attr[98,100|102,103|101,102|103,104]" open[59,106|60,63|104,105]/ text[106,107] close[107,113|109,112] text[113,114] end=114
```

## parses: tree

```
Document[0,114]
  childNodes: Element[0,113] name="svg" name[1,4] content[40,107] startTag[0,40] endTag[107,113]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,57] name="circle" selfClosing name[43,49] content[57,57] startTag[42,57]
      attributes: Attribute[50,55] name="r" value="0" name[50,51] value[53,54]
    childNodes[2]: Text[57,59] value="\n\t"
    childNodes[3]: Element[59,106] name="set" selfClosing name[60,63] content[106,106] startTag[59,106]
      attributes[0]: Attribute[64,79] name="href" value="#missing" name[64,68] value[70,78]
      attributes[1]: Attribute[80,97] name="attributeName" value="r" name[80,93] value[95,96]
      attributes[2]: Attribute[98,104] name="to" value="1" name[98,100] value[102,103]
    childNodes[4]: Text[106,107] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<circle r="0"/>
	<set href="#missing" attributeName="r" to="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="0"/><set href="#missing" attributeName="r" to="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<circle r="0"/>
	<set href="#missing" attributeName="r" to="1"/>
</svg>

```
