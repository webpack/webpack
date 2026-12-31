## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,72] close[72,80|74,79] attr[86,91|93,94|92,93|94,95]" open[80,97|81,85|95,96]/ close[97,103|99,102] text[103,104] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,103] name="svg" name[1,4] content[40,97] startTag[0,40] endTag[97,103]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,80] name="style" name[41,46] content[47,72] startTag[40,47] endTag[72,80]
      childNodes: Text[47,72] value="a{b{fill:red}}a{fill:red}"
    childNodes[1]: Element[80,97] name="rect" selfClosing name[81,85] content[97,97] startTag[80,97]
      attributes: Attribute[86,95] name="class" value="a" name[86,91] value[93,94]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a{b{fill:red}}a{fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a{b{fill:red}}a{fill:red}</style><rect class="a"/></svg>

```
