## tokenizes: tokens

```
doctype[0,59|10,11|-1,-1|-1,-1|13,57] text[59,61] open[61,64|62,63] text[64,83] close[83,87|85,86] text[87,89] end=89
```

## parses: tree

```
Document[0,89]
  childNodes[0]: Doctype[0,59] name="r"
  childNodes[1]: Element[61,87] name="r" name[62,63] content[64,83] startTag[61,64] endTag[83,87]
    childNodes[0]: Text[64,70] value="a\nb\n"
    childNodes[1]: Element[70,73] name="x" selfClosing
      attributes: Attribute[-1,-1] name="a" value="1"
    childNodes[2]: Text[70,79] value="t\nc("
    childNodes[3]: Element[76,79] name="x" selfClosing
      attributes: Attribute[-1,-1] name="a" value="1"
    childNodes[4]: Text[76,80] value="t)d"
    childNodes[5]: Element[80,83] name="x" selfClosing
      attributes: Attribute[-1,-1] name="a" value="1"
    childNodes[6]: Text[80,83] value="t"
```

## prints {"xml":true,"mode":"minify"}: code

```
"<!DOCTYPE r [<!ENTITY e \"<x a='1'/>t\"><!ENTITY w \"(&e;)\">]>\r\n<r>a\r\nb\r\n&e;\r\nc&w;d&e;</r>\r\n"
```
