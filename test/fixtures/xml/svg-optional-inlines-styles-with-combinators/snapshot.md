## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,82] close[82,90|84,89] open[90,93|91,92] open[93,96|94,95] open[96,103|97,101|101,102]/ open[103,112|104,110|110,111]/ close[112,116|114,115] close[116,120|118,119] open[120,127|121,125|125,126]/ close[127,133|129,132] text[133,134] end=134
```

## parses: tree

```
Document[0,134]
  childNodes: Element[0,133] name="svg" name[1,4] content[40,127] startTag[0,40] endTag[127,133]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,90] name="style" name[41,46] content[47,82] startTag[40,47] endTag[82,90]
      childNodes: Text[47,82] value="g rect{fill:red}g>circle{fill:blue}"
    childNodes[1]: Element[90,120] name="g" name[91,92] content[93,116] startTag[90,93] endTag[116,120]
      childNodes: Element[93,116] name="a" name[94,95] content[96,112] startTag[93,96] endTag[112,116]
        childNodes[0]: Element[96,103] name="rect" selfClosing name[97,101] content[103,103] startTag[96,103]
        childNodes[1]: Element[103,112] name="circle" selfClosing name[104,110] content[112,112] startTag[103,112]
    childNodes[2]: Element[120,127] name="rect" selfClosing name[121,125] content[127,127] startTag[120,127]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>g rect{fill:red}g>circle{fill:blue}</style><g><a><rect/><circle/></a></g><rect/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><a><rect style="fill:red"/><circle/></a></g><rect/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>g rect{fill:red}g>circle{fill:blue}</style><g><a><rect/><circle/></a></g><rect/></svg>

```
