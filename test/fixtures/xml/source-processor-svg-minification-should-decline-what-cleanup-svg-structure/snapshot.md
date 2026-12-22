## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] attr[49,50|52,56|51,52|56,57]" attr[58,63|65,82|64,65|82,83]" open[43,85|44,48|83,84]/ attr[91,92|94,98|93,94|98,99]" attr[100,104|106,110|105,106|110,111]" attr[112,117|119,127|118,119|127,128]" open[85,130|86,90|128,129]/ close[130,134|132,133] close[134,140|136,139] end=140
```

## parses: tree

```
Document[0,140]
  childNodes: Element[0,140] name="svg" name[1,4] content[40,134] startTag[0,40] endTag[134,140]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,134] name="g" name[41,42] content[43,130] startTag[40,43] endTag[130,134]
      childNodes[0]: Element[43,85] name="path" selfClosing name[44,48] content[85,85] startTag[43,85]
        attributes[0]: Attribute[49,57] name="d" value="M0 0" name[49,50] value[52,56]
        attributes[1]: Attribute[58,83] name="style" value="stroke-width:2.50" name[58,63] value[65,82]
      childNodes[1]: Element[85,130] name="path" selfClosing name[86,90] content[130,130] startTag[85,130]
        attributes[0]: Attribute[91,99] name="d" value="M0 0" name[91,92] value[94,98]
        attributes[1]: Attribute[100,111] name="fill" value="blue" name[100,104] value[106,110]
        attributes[2]: Attribute[112,128] name="style" value="fill:red" name[112,117] value[119,127]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><path d="M0 0" style="stroke-width:2.50"/><path d="M0 0" fill="blue" style="fill:red"/></g></svg>
```

## prints {"mode":"minify","cleanupSvgStructure":true,"shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" stroke-width="2.5"/><path d="M0 0" fill="red"/></svg>
```
