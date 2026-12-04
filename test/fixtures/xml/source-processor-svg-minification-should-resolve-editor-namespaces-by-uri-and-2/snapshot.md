## tokenizes: tokens

```
attr[6,13|15,58|14,15|58,59]" attr[60,69|71,75|70,71|75,76]" open[0,77|1,5] open[77,86|78,84|84,85]/ close[86,93|88,92] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,93] name="root" name[1,5] content[77,86] startTag[0,77] endTag[86,93]
    attributes[0]: Attribute[6,59] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[6,13] value[15,58]
    attributes[1]: Attribute[60,76] name="e:version" value="keep" name[60,69] value[71,75]
    childNodes: Element[77,86] name="e:view" selfClosing name[78,84] content[86,86] startTag[77,86]
```

## prints {"xml":true,"mode":"minify"}: code

```
<root xmlns:e="http://www.inkscape.org/namespaces/inkscape" e:version="keep"><e:view/></root>
```
