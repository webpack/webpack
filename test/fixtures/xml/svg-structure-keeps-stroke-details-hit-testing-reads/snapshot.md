## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,57|59,65|58,59|65,66]" open[40,67|41,42] attr[73,74|76,83|75,76|83,84]" attr[85,99|101,106|100,101|106,107]" attr[108,124|126,127|125,126|127,128]" open[67,130|68,72|128,129]/ close[130,134|132,133] attr[140,141|143,150|142,143|150,151]" attr[152,166|168,181|167,168|181,182]" attr[183,198|200,205|199,200|205,206]" open[134,208|135,139|206,207]/ attr[214,215|217,224|216,217|224,225]" attr[226,240|242,247|241,242|247,248]" open[208,250|209,213|248,249]/ close[250,256|252,255] text[256,257] end=257
```

## parses: tree

```
Document[0,257]
  childNodes: Element[0,256] name="svg" name[1,4] content[40,250] startTag[0,40] endTag[250,256]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,134] name="g" name[41,42] content[67,130] startTag[40,67] endTag[130,134]
      attributes: Attribute[43,66] name="pointer-events" value="stroke" name[43,57] value[59,65]
      childNodes: Element[67,130] name="path" selfClosing name[68,72] content[130,130] startTag[67,130]
        attributes[0]: Attribute[73,84] name="d" value="M0 0h10" name[73,74] value[76,83]
        attributes[1]: Attribute[85,107] name="stroke-linecap" value="round" name[85,99] value[101,106]
        attributes[2]: Attribute[108,128] name="stroke-dasharray" value="2" name[108,124] value[126,127]
    childNodes[1]: Element[134,208] name="path" selfClosing name[135,139] content[208,208] startTag[134,208]
      attributes[0]: Attribute[140,151] name="d" value="M0 0h10" name[140,141] value[143,150]
      attributes[1]: Attribute[152,182] name="pointer-events" value="visibleStroke" name[152,166] value[168,181]
      attributes[2]: Attribute[183,206] name="stroke-linejoin" value="round" name[183,198] value[200,205]
    childNodes[2]: Element[208,250] name="path" selfClosing name[209,213] content[250,250] startTag[208,250]
      attributes[0]: Attribute[214,225] name="d" value="M0 0h10" name[214,215] value[217,224]
      attributes[1]: Attribute[226,248] name="stroke-linecap" value="round" name[226,240] value[242,247]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g pointer-events="stroke"><path d="M0 0h10" stroke-linecap="round" stroke-dasharray="2"/></g><path d="M0 0h10" pointer-events="visibleStroke" stroke-linejoin="round"/><path d="M0 0h10" stroke-linecap="round"/></svg>
```

## prints {"mode":"minify","cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g pointer-events="stroke"><path d="M0 0h10" stroke-linecap="round" stroke-dasharray="2"/></g><path d="M0 0h10" pointer-events="visibleStroke" stroke-linejoin="round"/><path d="M0 0h10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g pointer-events="stroke"><path d="M0 0h10" stroke-linecap="round" stroke-dasharray="2"/></g><path d="M0 0h10" pointer-events="visibleStroke" stroke-linejoin="round"/><path d="M0 0h10" stroke-linecap="round"/></svg>

```
