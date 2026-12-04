## tokenizes: tokens

```
doctype[0,40|10,13|-1,-1|-1,-1|15,38] attr[45,50|52,78|51,52|78,79]" open[40,80|41,44] open[80,90|81,89] text[90,94] close[94,105|96,104] text[105,113] close[113,119|115,118] end=119
```

## parses: tree

```
Document[0,119]
  childNodes[0]: Doctype[0,40] name="svg"
  childNodes[1]: Element[40,119] name="svg" name[41,44] content[80,113] startTag[40,80] endTag[113,119]
    attributes: Attribute[45,79] name="xmlns" value="http://www.w3.org/2000/svg" name[45,50] value[52,78]
    childNodes[0]: Element[80,105] name="metadata" name[81,89] content[90,94] startTag[80,90] endTag[94,105]
      childNodes: Text[90,94] value="data"
    childNodes[1]: Element[105,113] name="g" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY markup "<g/>">]><svg xmlns="http://www.w3.org/2000/svg"><metadata>data</metadata>&markup;</svg>
```
