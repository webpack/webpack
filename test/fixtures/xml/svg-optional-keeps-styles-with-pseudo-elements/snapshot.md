## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,66] close[66,74|68,73] attr[80,85|87,88|86,87|88,89]" open[74,91|75,79|89,90]/ close[91,97|93,96] text[97,98] end=98
```

## parses: tree

```
Document[0,98]
  childNodes: Element[0,97] name="svg" name[1,4] content[40,91] startTag[0,40] endTag[91,97]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,74] name="style" name[41,46] content[47,66] startTag[40,47] endTag[66,74]
      childNodes: Text[47,66] value="a::before{fill:red}"
    childNodes[1]: Element[74,91] name="rect" selfClosing name[75,79] content[91,91] startTag[74,91]
      attributes: Attribute[80,89] name="class" value="a" name[80,85] value[87,88]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a::before{fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a::before{fill:red}</style><rect class="a"/></svg>

```
