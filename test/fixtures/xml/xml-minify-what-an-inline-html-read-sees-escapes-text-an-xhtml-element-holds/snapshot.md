## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,55|41,54] attr[60,65|67,95|66,67|95,96]" open[55,97|56,59] text[97,149] close[149,155|151,154] attr[160,165|167,195|166,167|195,196]" open[155,197|156,159] open[197,204|198,203] text[204,255] close[255,263|257,262] close[263,269|265,268] close[269,285|271,284] close[285,291|287,290] end=291
```

## parses: tree

```
Document[0,291]
  childNodes: Element[0,291] name="svg" name[1,4] content[40,285] startTag[0,40] endTag[285,291]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,285] name="foreignObject" name[41,54] content[55,269] startTag[40,55] endTag[269,285]
      childNodes[0]: Element[55,155] name="pre" name[56,59] content[97,149] startTag[55,97] endTag[149,155]
        attributes: Attribute[60,96] name="xmlns" value="http://www.w3.org/1999/xhtml" name[60,65] value[67,95]
        childNodes: Text[97,149] value="<<<<<><b data-x>>>>"
      childNodes[1]: Element[155,269] name="div" name[156,159] content[197,263] startTag[155,197] endTag[263,269]
        attributes: Attribute[160,196] name="xmlns" value="http://www.w3.org/1999/xhtml" name[160,165] value[167,195]
        childNodes: Element[197,263] name="style" name[198,203] content[204,255] startTag[197,204] endTag[255,263]
          childNodes: Text[204,255] value=".a::after{content:\"</style><b data-x>\"}"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><pre xmlns="http://www.w3.org/1999/xhtml">&lt;&lt;&lt;&lt;&lt;&gt;&lt;b data-x&gt;&gt;&gt;&gt;</pre><div xmlns="http://www.w3.org/1999/xhtml"><style>.a::after{content:"&lt;/style&gt;&lt;b data-x&gt;"}</style></div></foreignObject></svg>
```
