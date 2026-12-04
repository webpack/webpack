## tokenizes: tokens

```
doctype[0,69|10,13|-1,-1|-1,-1|15,67] attr[74,79|81,107|80,81|107,108]" attr[109,113|115,122|114,115|122,123]" open[69,124|70,73] attr[130,131|133,149|132,133|149,150]" attr[151,160|162,176|161,162|176,177]" open[124,179|125,129|177,178]/ open[179,183|180,181|181,182]/ close[183,189|185,188] end=189
```

## parses: tree

```
Document[0,189]
  childNodes[0]: Doctype[0,69] name="svg"
  childNodes[1]: Element[69,189] name="svg" name[70,73] content[124,183] startTag[69,124] endTag[183,189]
    attributes[0]: Attribute[74,108] name="xmlns" value="http://www.w3.org/2000/svg" name[74,79] value[81,107]
    attributes[1]: Attribute[109,123] name="fill" value="#ff0000" name[109,113] value[115,122]
    childNodes[0]: Element[124,179] name="path" selfClosing name[125,129] content[179,179] startTag[124,179]
      attributes[0]: Attribute[130,150] name="d" value="M000 000L001 002" name[130,131] value[133,149]
      attributes[1]: Attribute[151,177] name="transform" value="scale(001 001)" name[151,160] value[162,176]
    childNodes[1]: Element[179,183] name="g" selfClosing name[180,181] content[183,183] startTag[179,183]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg xmlns="http://www.w3.org/2000/svg" fill="#ff0000"><path d="M000 000L001 002" transform="scale(001 001)"/><g/></svg>
```
