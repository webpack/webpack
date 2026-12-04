## tokenizes: tokens

```
doctype[0,69|10,13|-1,-1|-1,-1|15,67] attr[74,79|81,107|80,81|107,108]" open[69,109|70,73] text[109,110] open[110,113|111,112] text[113,114] close[114,118|116,117] text[118,119] close[119,125|121,124] end=125
```

## parses: tree

```
Document[0,125]
  childNodes[0]: Doctype[0,69] name="svg"
  childNodes[1]: Element[69,125] name="svg" name[70,73] content[109,119] startTag[69,109] endTag[119,125]
    attributes: Attribute[74,108] name="xmlns" value="http://www.w3.org/2000/svg" name[74,79] value[81,107]
    childNodes[0]: Text[109,110] value=" "
    childNodes[1]: Element[110,118] name="g" name[111,112] content[113,114] startTag[110,113] endTag[114,118]
      childNodes: Text[113,114] value=" "
    childNodes[2]: Text[118,119] value=" "
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg xmlns="http://www.w3.org/2000/svg"> <g> </g> </svg>
```
