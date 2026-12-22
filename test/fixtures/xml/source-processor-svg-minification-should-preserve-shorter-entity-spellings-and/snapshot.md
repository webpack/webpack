## tokenizes: tokens

```
doctype[0,85|10,13|-1,-1|-1,-1|15,83] attr[90,95|97,123|96,97|123,124]" open[85,125|86,89] attr[131,136|138,141|137,138|141,142]" open[125,144|126,130|142,143]/ attr[153,159|161,164|160,161|164,165]" open[144,167|145,152|165,166]/ close[167,173|169,172] end=173
```

## parses: tree

```
Document[0,173]
  childNodes[0]: Doctype[0,85] name="svg"
  childNodes[1]: Element[85,173] name="svg" name[86,89] content[125,167] startTag[85,125] endTag[167,173]
    attributes: Attribute[90,124] name="xmlns" value="http://www.w3.org/2000/svg" name[90,95] value[97,123]
    childNodes[0]: Element[125,144] name="rect" selfClosing name[126,130] content[144,144] startTag[125,144]
      attributes: Attribute[131,142] name="width" value="000001.50" name[131,136] value[138,141]
    childNodes[1]: Element[144,167] name="polygon" selfClosing name[145,152] content[167,167] startTag[144,167]
      attributes: Attribute[153,165] name="points" value="0001.00 0002.00 0003.00 0004.00" name[153,159] value[161,164]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY n "000001.50"><!ENTITY p "0001.00 0002.00 0003.00 0004.00">]><svg xmlns="http://www.w3.org/2000/svg"><rect width="&n;"/><polygon points="&p;"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<!DOCTYPE svg [<!ENTITY n "000001.50"><!ENTITY p "0001.00 0002.00 0003.00 0004.00">]><svg xmlns="http://www.w3.org/2000/svg"><rect width="1.5"/><polygon points="&p;"/></svg>
```
