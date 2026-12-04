## tokenizes: tokens

```
doctype[0,147|10,11|-1,-1|-1,-1|13,145] attr[150,151|153,156|152,153|156,157]' open[147,159|148,149|157,158]/ end=159
```

## parses: tree

```
Document[0,159]
  childNodes[0]: Doctype[0,147] name="r"
  childNodes[1]: Element[147,159] name="r" selfClosing name[148,149] content[159,159] startTag[147,159]
    attributes[0]: Attribute[150,157] name="i" value="1" name[150,151] value[153,156]
    attributes[1]: Attribute[-1,-1] name="n" value="a"
    attributes[2]: Attribute[-1,-1] name="e" value="y"
    attributes[3]: Attribute[-1,-1] name="f" value="f"
    attributes[4]: Attribute[-1,-1] name="t" value="t"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ATTLIST r n NOTATION (a|b) 'a' e (x | y) 'y' i ID #IMPLIED f CDATA #FIXED "f" t NMTOKEN ' t '><!ATTLIST q><!ATTLIST r broken (open]><r i="1"/>
```
