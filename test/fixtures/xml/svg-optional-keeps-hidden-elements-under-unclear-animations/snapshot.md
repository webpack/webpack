## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[50,51|53,54|52,53|54,55]" open[42,57|43,49|55,56]/ text[57,59] attr[64,68|70,86|69,70|86,87]" attr[88,101|103,104|102,103|104,105]" attr[106,108|110,111|109,110|111,112]" open[59,114|60,63|112,113]/ text[114,115] close[115,121|117,120] text[121,122] end=122
```

## parses: tree

```
Document[0,122]
  childNodes: Element[0,121] name="svg" name[1,4] content[40,115] startTag[0,40] endTag[115,121]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,57] name="circle" selfClosing name[43,49] content[57,57] startTag[42,57]
      attributes: Attribute[50,55] name="r" value="0" name[50,51] value[53,54]
    childNodes[2]: Text[57,59] value="\n\t"
    childNodes[3]: Element[59,114] name="set" selfClosing name[60,63] content[114,114] startTag[59,114]
      attributes[0]: Attribute[64,87] name="href" value="other.svg#target" name[64,68] value[70,86]
      attributes[1]: Attribute[88,105] name="attributeName" value="r" name[88,101] value[103,104]
      attributes[2]: Attribute[106,112] name="to" value="1" name[106,108] value[110,111]
    childNodes[4]: Text[114,115] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<circle r="0"/>
	<set href="other.svg#target" attributeName="r" to="1"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="0"/><set href="other.svg#target" attributeName="r" to="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<circle r="0"/>
	<set href="other.svg#target" attributeName="r" to="1"/>
</svg>

```
