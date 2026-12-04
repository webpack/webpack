## tokenizes: tokens

```
doctype[0,168|10,11|-1,-1|-1,-1|13,166] attr[171,172|174,180|173,174|180,181]" attr[182,183|185,186|184,185|186,187]" open[168,189|169,170|187,188]/ end=189
```

## parses: tree

```
Document[0,189]
  childNodes[0]: Doctype[0,168] name="d"
  childNodes[1]: Element[168,189] name="d" selfClosing name[169,170] content[189,189] startTag[168,189]
    attributes[0]: Attribute[171,181] name="a" value="1 2" name[171,172] value[174,180]
    attributes[1]: Attribute[182,187] name="c" value="u" name[182,183] value[185,186]
    attributes[2]: Attribute[-1,-1] name="b" value="q"
    attributes[3]: Attribute[-1,-1] name="n" value="p"
    attributes[4]: Attribute[-1,-1] name="f" value="w"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d><!ATTLIST d a NMTOKENS "  x  y " b CDATA #FIXED "q" c (u|v) #IMPLIED n NOTATION (p) "p" e ID #REQUIRED><!ATTLIST d a CDATA "z" f NMTOKEN 'w'>]><d a="1 2" c="u"/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d><!ATTLIST d a NMTOKENS "  x  y " b CDATA #FIXED "q" c (u|v) #IMPLIED n NOTATION (p) "p" e ID #REQUIRED><!ATTLIST d a CDATA "z" f NMTOKEN 'w'>]><d a=" 1  2 " c="u"/>
```
