## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,63] close[63,71|65,70] attr[77,82|84,85|83,84|85,86]" open[71,88|72,76|86,87]/ close[88,94|90,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes: Element[0,94] name="svg" name[1,4] content[40,88] startTag[0,40] endTag[88,94]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,71] name="style" name[41,46] content[47,63] startTag[40,47] endTag[63,71]
      childNodes: Text[47,63] value="[a|=b]{fill:red}"
    childNodes[1]: Element[71,88] name="rect" selfClosing name[72,76] content[88,88] startTag[71,88]
      attributes: Attribute[77,86] name="class" value="a" name[77,82] value[84,85]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>[a|=b]{fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>[a|=b]{fill:red}</style><rect class="a"/></svg>

```
