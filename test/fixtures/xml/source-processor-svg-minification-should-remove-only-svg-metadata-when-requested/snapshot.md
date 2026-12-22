## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,52] close[52,60|54,59] open[60,66|61,65] text[66,77] close[77,84|79,83] open[84,87|85,86] open[87,97|88,96] open[97,105|98,104] text[105,111] close[111,120|113,119] close[120,131|122,130] close[131,135|133,134] open[135,150|136,149] attr[160,165|167,175|166,167|175,176]" open[150,177|151,159] text[177,181] close[181,192|183,191] close[192,208|194,207] open[208,218|209,217] text[218,222] close[222,233|224,232] close[233,239|235,238] end=239
```

## parses: tree

```
Document[0,239]
  childNodes: Element[0,239] name="svg" name[1,4] content[40,233] startTag[0,40] endTag[233,239]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,60] name="title" name[41,46] content[47,52] startTag[40,47] endTag[52,60]
      childNodes: Text[47,52] value="Title"
    childNodes[1]: Element[60,84] name="desc" name[61,65] content[66,77] startTag[60,66] endTag[77,84]
      childNodes: Text[66,77] value="Description"
    childNodes[2]: Element[84,135] name="g" name[85,86] content[87,131] startTag[84,87] endTag[131,135]
      childNodes: Element[87,131] name="metadata" name[88,96] content[97,120] startTag[87,97] endTag[120,131]
        childNodes: Element[97,120] name="record" name[98,104] content[105,111] startTag[97,105] endTag[111,120]
          childNodes: Text[105,111] value="editor"
    childNodes[3]: Element[135,208] name="foreignObject" name[136,149] content[150,192] startTag[135,150] endTag[192,208]
      childNodes: Element[150,192] name="metadata" name[151,159] content[177,181] startTag[150,177] endTag[181,192]
        attributes: Attribute[160,176] name="xmlns" value="urn:data" name[160,165] value[167,175]
        childNodes: Text[177,181] value="keep"
    childNodes[4]: Element[208,233] name="Metadata" name[209,217] content[218,222] startTag[208,218] endTag[222,233]
      childNodes: Text[218,222] value="case"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><title>Title</title><desc>Description</desc><g><metadata><record>editor</record></metadata></g><foreignObject><metadata xmlns="urn:data">keep</metadata></foreignObject><Metadata>case</Metadata></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><title>Title</title><desc>Description</desc><g/><foreignObject><metadata xmlns="urn:data">keep</metadata></foreignObject><Metadata>case</Metadata></svg>
```
