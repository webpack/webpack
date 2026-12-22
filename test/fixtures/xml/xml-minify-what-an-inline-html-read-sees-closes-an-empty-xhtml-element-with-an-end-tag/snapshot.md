## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,55|41,54] attr[58,63|65,93|64,65|93,94]" open[55,95|56,57] close[95,99|97,98] close[99,115|101,114] open[115,121|116,120] text[121,173] close[173,180|175,179] open[180,186|181,185] close[186,193|188,192] close[193,199|195,198] end=199
```

## parses: tree

```
Document[0,199]
  childNodes: Element[0,199] name="svg" name[1,4] content[40,193] startTag[0,40] endTag[193,199]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,115] name="foreignObject" name[41,54] content[55,99] startTag[40,55] endTag[99,115]
      childNodes: Element[55,99] name="i" name[56,57] content[95,95] startTag[55,95] endTag[95,99]
        attributes: Attribute[58,94] name="xmlns" value="http://www.w3.org/1999/xhtml" name[58,63] value[65,93]
    childNodes[1]: Element[115,180] name="text" name[116,120] content[121,173] startTag[115,121] endTag[173,180]
      childNodes: Text[121,173] value="<<<<<><b data-x>>>>"
    childNodes[2]: Element[180,193] name="rect" name[181,185] content[186,186] startTag[180,186] endTag[186,193]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><i xmlns="http://www.w3.org/1999/xhtml"></i></foreignObject><text>&lt;&lt;&lt;&lt;&lt;&gt;&lt;b data-x&gt;&gt;&gt;&gt;</text><rect></rect></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><i xmlns="http://www.w3.org/1999/xhtml"></i></foreignObject><text><![CDATA[<<<<<><b data-x>>>>]]></text><rect/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"a.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><i xmlns="http://www.w3.org/1999/xhtml"></i></foreignObject><text><![CDATA[<<<<<><b data-x>>>>]]></text><rect/></svg>
```
