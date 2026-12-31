## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,59] close[59,67|61,66] attr[73,78|80,81|79,80|81,82]" open[67,84|68,72|82,83]/ close[84,90|86,89] text[90,91] end=91
```

## parses: tree

```
Document[0,91]
  childNodes: Element[0,90] name="svg" name[1,4] content[40,84] startTag[0,40] endTag[84,90]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,67] name="style" name[41,46] content[47,59] startTag[40,47] endTag[59,67]
      childNodes: Text[47,59] value="a,{fill:red}"
    childNodes[1]: Element[67,84] name="rect" selfClosing name[68,72] content[84,84] startTag[67,84]
      attributes: Attribute[73,82] name="class" value="a" name[73,78] value[80,81]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a,{fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a,{fill:red}</style><rect class="a"/></svg>

```
