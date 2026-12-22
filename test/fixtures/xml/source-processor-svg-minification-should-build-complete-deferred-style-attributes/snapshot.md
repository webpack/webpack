## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,48|50,61|49,50|61,62]" open[40,64|41,42|62,63]/ close[64,70|66,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,70] name="svg" name[1,4] content[40,64] startTag[0,40] endTag[64,70]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,64] name="g" selfClosing name[41,42] content[64,64] startTag[40,64]
      attributes: Attribute[43,62] name="style" value="/* empty */" name[43,48] value[50,61]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="/* empty */"/></svg>
```

## prints {"mode":"minify","removeEmptyAttributes":true,"deferEmbeddedSource":[]}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g\u00000:0\u0000/></svg>
```
