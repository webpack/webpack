## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,65] close[65,73|67,72] attr[79,84|86,87|85,86|87,88]" open[73,90|74,78|88,89]/ close[90,96|92,95] text[96,97] end=97
```

## parses: tree

```
Document[0,97]
  childNodes: Element[0,96] name="svg" name[1,4] content[40,90] startTag[0,40] endTag[90,96]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,73] name="style" name[41,46] content[47,65] startTag[40,47] endTag[65,73]
      childNodes: Text[47,65] value=".a{--X:1;fill:red}"
    childNodes[1]: Element[73,90] name="rect" selfClosing name[74,78] content[90,90] startTag[73,90]
      attributes: Attribute[79,88] name="class" value="a" name[79,84] value[86,87]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{--X:1;fill:red}</style><rect class="a"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect style="--X:1;fill:red"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.a{--X:1;fill:red}</style><rect class="a"/></svg>

```
