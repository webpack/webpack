## tokenizes: tokens

```
doctype[0,54|10,13|-1,-1|-1,-1|15,52] attr[59,64|66,92|65,66|92,93]" open[54,94|55,58] open[94,104|95,103] text[104,108] close[108,119|110,118] close[119,125|121,124] end=125
```

## parses: tree

```
Document[0,125]
  childNodes[0]: Doctype[0,54] name="svg"
  childNodes[1]: Element[54,125] name="svg" name[55,58] content[94,119] startTag[54,94] endTag[119,125]
    attributes: Attribute[59,93] name="xmlns" value="http://www.w3.org/2000/svg" name[59,64] value[66,92]
    childNodes: Element[94,119] name="metadata" name[95,103] content[104,108] startTag[94,104] endTag[108,119]
      attributes: Attribute[-1,-1] name="id" value="record"
      childNodes: Text[104,108] value="kept"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST metadata id CDATA "record">]><svg xmlns="http://www.w3.org/2000/svg"><metadata>kept</metadata></svg>
```
