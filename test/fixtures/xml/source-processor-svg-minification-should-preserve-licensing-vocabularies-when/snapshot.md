## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,48|50,82|49,50|82,83]" attr[84,92|94,124|93,94|124,125]" open[0,126|1,4] open[126,136|127,135] open[136,146|137,145] text[146,152] close[152,163|154,162] open[163,175|164,174] text[175,182] close[182,195|184,194] close[195,206|197,205] close[206,212|208,211] end=212
```

## parses: tree

```
Document[0,212]
  childNodes: Element[0,212] name="svg" name[1,4] content[126,206] startTag[0,126] endTag[206,212]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,83] name="xmlns:dc" value="http://purl.org/dc/elements/1.1/" name[40,48] value[50,82]
    attributes[2]: Attribute[84,125] name="xmlns:cc" value="http://creativecommons.org/ns#" name[84,92] value[94,124]
    childNodes: Element[126,206] name="metadata" name[127,135] content[136,195] startTag[126,136] endTag[195,206]
      childNodes[0]: Element[136,163] name="dc:title" name[137,145] content[146,152] startTag[136,146] endTag[152,163]
        childNodes: Text[146,152] value="Credit"
      childNodes[1]: Element[163,195] name="cc:license" name[164,174] content[175,182] startTag[163,175] endTag[182,195]
        childNodes: Text[175,182] value="License"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:cc="http://creativecommons.org/ns#"
><metadata><dc:title>Credit</dc:title><cc:license>License</cc:license></metadata></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#"><metadata><dc:title>Credit</dc:title><cc:license>License</cc:license></metadata></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#"><metadata><dc:title>Credit</dc:title><cc:license>License</cc:license></metadata></svg>
```

## prints {"mode":"minify","removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:cc="http://creativecommons.org/ns#"><metadata><dc:title>Credit</dc:title><cc:license>License</cc:license></metadata></svg>
```
