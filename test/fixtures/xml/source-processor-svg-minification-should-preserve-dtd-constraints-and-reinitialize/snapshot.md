## tokenizes: tokens

```
doctype[0,60|10,13|-1,-1|-1,-1|15,58] attr[65,70|72,98|71,72|98,99]" open[60,100|61,64] attr[106,111|113,119|112,113|119,120]" attr[121,122|124,130|123,124|130,131]" open[100,133|101,105|131,132]/ open[133,140|134,138|138,139]/ close[140,146|142,145] end=146
```

## parses: tree

```
Document[0,146]
  childNodes[0]: Doctype[0,60] name="svg"
  childNodes[1]: Element[60,146] name="svg" name[61,64] content[100,140] startTag[60,100] endTag[140,146]
    attributes: Attribute[65,99] name="xmlns" value="http://www.w3.org/2000/svg" name[65,70] value[72,98]
    childNodes[0]: Element[100,133] name="rect" selfClosing name[101,105] content[133,133] startTag[100,133]
      attributes[0]: Attribute[106,120] name="width" value="001.00" name[106,111] value[113,119]
      attributes[1]: Attribute[121,131] name="x" value="001.00" name[121,122] value[124,130]
    childNodes[1]: Element[133,140] name="rect" selfClosing name[134,138] content[140,140] startTag[133,140]
      attributes: Attribute[-1,-1] name="width" value="001.00"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST rect width CDATA #FIXED "001.00">]><svg xmlns="http://www.w3.org/2000/svg"><rect width="001.00" x="001.00"/><rect/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<!DOCTYPE svg [<!ATTLIST rect width CDATA #FIXED "001.00">]><svg xmlns="http://www.w3.org/2000/svg"><rect width="001.00" x="1"/><rect/></svg>
```
