## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]' open[0,40|1,4] open[40,47|41,46] text[47,53] close[53,61|55,60] close[61,67|63,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[0,67] name="svg" name[1,4] content[40,61] startTag[0,40] endTag[61,67]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,61] name="style" name[41,46] content[47,53] startTag[40,47] endTag[53,61]
      childNodes: Text[47,53] value="a{b:c}"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns='http://www.w3.org/2000/svg'><style>a{b:c}</style></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a{b:c}</style></svg>
```
