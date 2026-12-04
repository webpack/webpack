## tokenizes: tokens

```
doctype[0,115|10,13|-1,-1|-1,-1|15,113] attr[120,125|127,153|126,127|153,154]" open[115,155|116,119] open[155,159|156,157|157,158]/ close[159,165|161,164] end=165
```

## parses: tree

```
Document[0,165]
  childNodes[0]: Doctype[0,115] name="svg"
  childNodes[1]: Element[115,165] name="svg" name[116,119] content[155,159] startTag[115,155] endTag[159,165]
    attributes: Attribute[120,154] name="xmlns" value="http://www.w3.org/2000/svg" name[120,125] value[127,153]
    childNodes: Element[155,159] name="g" selfClosing name[156,157] content[159,159] startTag[155,159]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ELEMENT svg (g)><!ELEMENT g EMPTY><!ATTLIST svg xmlns CDATA #FIXED "http://www.w3.org/2000/svg">]><svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```
