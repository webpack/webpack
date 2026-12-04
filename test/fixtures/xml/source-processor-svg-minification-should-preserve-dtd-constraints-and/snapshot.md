## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" attr[71,76|78,84|77,78|84,85]" open[31,87|32,35|85,86]/ end=87
```

## parses: tree

```
Document[0,87]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,87] name="svg" selfClosing name[32,35] content[87,87] startTag[31,87]
    attributes[0]: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    attributes[1]: Attribute[71,85] name="width" value="001.00" name[71,76] value[78,84]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg" width="001.00"/>
```
