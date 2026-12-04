## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,58|60,74|59,60|74,75]" attr[76,92|94,108|93,94|108,109]" open[40,111|41,45|109,110]/ close[111,117|113,116] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,117] name="svg" name[1,4] content[40,111] startTag[0,40] endTag[111,117]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,111] name="path" selfClosing name[41,45] content[111,111] startTag[40,111]
      attributes[0]: Attribute[46,75] name="stroke-width" value="context-stroke" name[46,58] value[60,74]
      attributes[1]: Attribute[76,109] name="stroke-dasharray" value="context-stroke" name[76,92] value[94,108]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path stroke-width="context-stroke" stroke-dasharray="context-stroke"/></svg>
```
