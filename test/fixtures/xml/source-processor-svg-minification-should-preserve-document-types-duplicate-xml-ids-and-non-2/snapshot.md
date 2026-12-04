## tokenizes: tokens

```
doctype[0,49|10,13|-1,-1|-1,-1|15,47] attr[54,59|61,87|60,61|87,88]" open[49,89|50,53] attr[97,99|101,102|100,101|102,103]" open[89,105|90,96|103,104]/ attr[113,115|117,118|116,117|118,119]" open[105,121|106,112|119,120]/ close[121,127|123,126] end=127
```

## parses: tree

```
Document[0,127]
  childNodes[0]: Doctype[0,49] name="svg"
  childNodes[1]: Element[49,127] name="svg" name[50,53] content[89,121] startTag[49,89] endTag[121,127]
    attributes: Attribute[54,88] name="xmlns" value="http://www.w3.org/2000/svg" name[54,59] value[61,87]
    childNodes[0]: Element[89,105] name="symbol" selfClosing name[90,96] content[105,105] startTag[89,105]
      attributes: Attribute[97,103] name="id" value="z" name[97,99] value[101,102]
    childNodes[1]: Element[105,121] name="symbol" selfClosing name[106,112] content[121,121] startTag[105,121]
      attributes: Attribute[113,119] name="id" value="a" name[113,115] value[117,118]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST symbol id ID #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><symbol id="z"/><symbol id="a"/></svg>
```
