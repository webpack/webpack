## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,61|48,49|61,62]" open[40,64|41,45|62,63]/ attr[70,71|73,85|72,73|85,86]" open[64,88|65,69|86,87]/ attr[94,95|97,115|96,97|115,116]" open[88,118|89,93|116,117]/ attr[124,125|127,145|126,127|145,146]" open[118,148|119,123|146,147]/ attr[154,155|157,162|156,157|162,163]" open[148,165|149,153|163,164]/ attr[171,172|174,183|173,174|183,184]" open[165,186|166,170|184,185]/ attr[192,193|195,211|194,195|211,212]" open[186,214|187,191|212,213]/ close[214,220|216,219] end=220
```

## parses: tree

```
Document[0,220]
  childNodes: Element[0,220] name="svg" name[1,4] content[40,214] startTag[0,40] endTag[214,220]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,64] name="path" selfClosing name[41,45] content[64,64] startTag[40,64]
      attributes: Attribute[46,62] name="d" value="M0 0l1e7 1e7" name[46,47] value[49,61]
    childNodes[1]: Element[64,88] name="path" selfClosing name[65,69] content[88,88] startTag[64,88]
      attributes: Attribute[70,86] name="d" value="M0 0L9e6 9e6" name[70,71] value[73,85]
    childNodes[2]: Element[88,118] name="path" selfClosing name[89,93] content[118,118] startTag[88,118]
      attributes: Attribute[94,116] name="d" value="M0 0A1 1 0 0 0 0 0" name[94,95] value[97,115]
    childNodes[3]: Element[118,148] name="path" selfClosing name[119,123] content[148,148] startTag[118,148]
      attributes: Attribute[124,146] name="d" value="m0 0a1 1 0 0 0 0 0" name[124,125] value[127,145]
    childNodes[4]: Element[148,165] name="path" selfClosing name[149,153] content[165,165] startTag[148,165]
      attributes: Attribute[154,163] name="d" value="M0 0," name[154,155] value[157,162]
    childNodes[5]: Element[165,186] name="path" selfClosing name[166,170] content[186,186] startTag[165,186]
      attributes: Attribute[171,184] name="d" value="M0 0,L1 1" name[171,172] value[174,183]
    childNodes[6]: Element[186,214] name="path" selfClosing name[187,191] content[214,214] startTag[186,214]
      attributes: Attribute[192,212] name="d" value="M1.5 1.5L1.7 1.7" name[192,193] value[195,211]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0l1e7 1e7"/><path d="M0 0L9e6 9e6"/><path d="M0 0A1 1 0 0 0 0 0"/><path d="m0 0a1 1 0 0 0 0 0"/><path d="M0 0,"/><path d="M0 0,L1 1"/><path d="M1.5 1.5L1.7 1.7"/></svg>
```

## prints {"mode":"minify","shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/><path d="M0 0"/><path d="M0 0"/><path d="M0 0"/><path d="M0 0,"/><path d="M0 0,L1 1"/><path d="M1.5 1.5"/></svg>
```
