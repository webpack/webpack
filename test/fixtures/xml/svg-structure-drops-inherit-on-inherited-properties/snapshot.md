## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,47|49,52|48,49|52,53]" open[40,54|41,42] attr[60,65|67,68|66,67|68,69]" attr[70,76|78,79|77,78|79,80]" attr[81,85|87,94|86,87|94,95]" attr[96,102|104,113|103,104|113,114]" attr[115,122|124,131|123,124|131,132]" open[54,134|55,59|132,133]/ close[134,138|136,137] attr[143,147|149,151|148,149|151,152]" attr[153,157|159,166|158,159|166,167]" open[138,169|139,142|167,168]/ attr[175,177|179,180|178,179|180,181]" attr[182,187|189,190|188,189|190,191]" attr[192,198|200,201|199,200|201,202]" attr[203,208|210,217|209,210|217,218]" open[169,220|170,174|218,219]/ close[220,226|222,225] text[226,227] end=227
```

## parses: tree

```
Document[0,227]
  childNodes: Element[0,226] name="svg" name[1,4] content[40,220] startTag[0,40] endTag[220,226]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,138] name="g" name[41,42] content[54,134] startTag[40,54] endTag[134,138]
      attributes: Attribute[43,53] name="fill" value="red" name[43,47] value[49,52]
      childNodes: Element[54,134] name="rect" selfClosing name[55,59] content[134,134] startTag[54,134]
        attributes[0]: Attribute[60,69] name="width" value="1" name[60,65] value[67,68]
        attributes[1]: Attribute[70,80] name="height" value="1" name[70,76] value[78,79]
        attributes[2]: Attribute[81,95] name="fill" value="INHERIT" name[81,85] value[87,94]
        attributes[3]: Attribute[96,114] name="stroke" value=" inherit " name[96,102] value[104,113]
        attributes[4]: Attribute[115,132] name="opacity" value="inherit" name[115,122] value[124,131]
    childNodes[1]: Element[138,169] name="use" selfClosing name[139,142] content[169,169] startTag[138,169]
      attributes[0]: Attribute[143,152] name="href" value="#r" name[143,147] value[149,151]
      attributes[1]: Attribute[153,167] name="fill" value="inherit" name[153,157] value[159,166]
    childNodes[2]: Element[169,220] name="rect" selfClosing name[170,174] content[220,220] startTag[169,220]
      attributes[0]: Attribute[175,181] name="id" value="r" name[175,177] value[179,180]
      attributes[1]: Attribute[182,191] name="width" value="1" name[182,187] value[189,190]
      attributes[2]: Attribute[192,202] name="height" value="1" name[192,198] value[200,201]
      attributes[3]: Attribute[203,218] name="color" value="inherit" name[203,208] value[210,217]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="red"><rect width="1" height="1" fill="INHERIT" stroke=" inherit " opacity="inherit"/></g><use href="#r" fill="inherit"/><rect id="r" width="1" height="1" color="inherit"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" opacity="inherit" fill="red"/><use href="#r"/><rect id="r" width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g fill="red"><rect width="1" height="1" fill="INHERIT" stroke=" inherit " opacity="inherit"/></g><use href="#r" fill="inherit"/><rect id="r" width="1" height="1" color="inherit"/></svg>

```
