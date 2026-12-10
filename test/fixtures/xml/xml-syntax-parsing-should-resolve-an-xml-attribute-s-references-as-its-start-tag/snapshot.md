## tokenizes: tokens

```
open[0,3|1,2] attr[6,7|9,12|8,9|12,13]" attr[14,15|17,20|16,17|20,21]" open[3,23|4,5|21,22]/ doctype[23,56|33,34|-1,-1|-1,-1|36,54] attr[59,60|62,65|61,62|65,66]" attr[67,68|70,77|69,70|77,78]" attr[79,80|82,86|81,82|86,87]" open[56,89|57,58|87,88]/ close[89,93|91,92] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,93] name="r" name[1,2] content[3,89] startTag[0,3] endTag[89,93]
    childNodes[0]: Element[3,23] name="a" selfClosing name[4,5] content[23,23] startTag[3,23]
      attributes[0]: Attribute[6,13] name="v" value="&e;" name[6,7] value[9,12]
      attributes[1]: Attribute[14,21] name="w" value="x y" name[14,15] value[17,20]
    childNodes[1]: Doctype[23,56] name="r"
    childNodes[2]: Element[56,89] name="b" selfClosing name[57,58] content[89,89] startTag[56,89]
      attributes[0]: Attribute[59,66] name="v" value="late" name[59,60] value[62,65]
      attributes[1]: Attribute[67,78] name="w" value="1\n2" name[67,68] value[70,77]
      attributes[2]: Attribute[79,87] name="x" value="p q" name[79,80] value[82,86]
```

## prints {"mode":"beautify"}: code

```
"<r><a v=\"&e;\" w=\"x\ty\"/><!DOCTYPE r [<!ENTITY e \"late\">]><b v=\"&e;\" w=\"1&#10;2\" x=\"p\r\nq\"/></r>"
```

## prints {"mode":"minify"}: code

```
<r><a v="&e;" w="x y"/><!DOCTYPE r [<!ENTITY e "late">]><b v="&e;" w="1&#10;2" x="p q"/></r>
```
