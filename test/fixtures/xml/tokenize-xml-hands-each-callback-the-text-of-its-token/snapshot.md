## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? doctype[21,51|31,32|-1,-1|-1,-1|34,49] attr[54,55|57,58|56,57|58,59]" attr[60,61|63,64|62,63|64,65]' attr[66,67|-1,-1] open[51,68|52,53] comment[68,83|77,80|68,77]<![CDATA[ comment[83,91|87,88|83,87]<!-- text[91,95] close[95,99|97,98] text[99,100] end=100
```

## parses: tree

```
Document[0,100]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Doctype[21,51] name="a"
  childNodes[2]: Element[51,99] name="a" name[52,53] content[68,95] startTag[51,68] endTag[95,99]
    attributes[0]: Attribute[54,59] name="b" value="1" name[54,55] value[57,58]
    attributes[1]: Attribute[60,65] name="c" value="2" name[60,61] value[63,64]
    attributes[2]: Attribute[66,67] name="d" name[66,67]
    childNodes[0]: Text[68,83] value="<d>"
    childNodes[1]: Comment[83,91] value="e"
    childNodes[2]: Text[91,95] value="fx"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE a [<!ENTITY e "x">]><a b="1" c="2" d="">&lt;d&gt;fx</a>
```

## parses {"entry":"tokenizeXml","visit":true}: tokens

```
comment[0,21|2,19|0,2]<? doctype[21,51|31,32|-1,-1|-1,-1|34,49] attr[54,55|57,58|56,57|58,59]" attr[60,61|63,64|62,63|64,65]' attr[66,67|-1,-1] open[51,68|52,53] comment[68,83|77,80|68,77]<![CDATA[ comment[83,91|87,88|83,87]<!-- text[91,95] close[95,99|97,98] text[99,100] end=100
```

## parses {"entry":"tokenizeXml","visit":true}: callbacks

```
comment "xml version=\"1.0\"" doctype "<!DOCTYPE a [<!ENTITY e \"x\">]>" attr "b" value "1" attr "c" value "2" attr "d" open "a" comment "<d>" comment "e" text "f&e;" close "a" text "\n"
```
