## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,70] close[70,78|72,77] attr[84,89|91,92|90,91|92,93]" open[78,95|79,83|93,94]/ close[95,101|97,100] text[101,102] end=102
```

## parses: tree

```
Document[0,102]
  childNodes: Element[0,101] name="svg" name[1,4] content[40,95] startTag[0,40] endTag[95,101]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,78] name="style" name[41,46] content[47,70] startTag[40,47] endTag[70,78]
      childNodes: Text[47,70] value=":not(:not(a)){fill:red}"
    childNodes[1]: Element[78,95] name="rect" selfClosing name[79,83] content[95,95] startTag[78,95]
      attributes: Attribute[84,93] name="class" value="a" name[84,89] value[91,92]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>:not(:not(a)){fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>:not(:not(a)){fill:red}</style><rect class="a"/></svg>

```
