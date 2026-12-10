## tokenizes: tokens

```
doctype[0,64|10,11|-1,-1|-1,-1|13,62] attr[67,68|70,80|69,70|80,81]" attr[82,83|85,102|84,85|102,103]" open[64,105|65,66|103,104]/ end=105
```

## parses: tree

```
Document[0,105]
  childNodes[0]: Doctype[0,64] name="r"
  childNodes[1]: Element[64,105] name="r" selfClosing name[65,66] content[105,105] startTag[64,105]
    attributes[0]: Attribute[67,81] name="t" value="a b" name[67,68] value[70,80]
    attributes[1]: Attribute[82,103] name="c" value=" a  b\n\tc " name[82,83] value[85,102]
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE r [<!ATTLIST r t NMTOKENS #IMPLIED c CDATA #IMPLIED>]><r t=\"  a \r\n b  \" c=\" a\r\n\tb&#10;&#9;c \"/>"
```

## prints {"mode":"minify"}: code

```
"<!DOCTYPE r [<!ATTLIST r t NMTOKENS #IMPLIED c CDATA #IMPLIED>]><r t=\"  a \r\n b  \" c=\" a  b&#10;&#9;c \"/>"
```
