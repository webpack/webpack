## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,71|48,49|71,72]" attr[73,74|76,85|75,76|85,86]" attr[87,92|94,118|93,94|118,119]" attr[120,126|128,139|127,128|139,140]" open[40,142|41,45|140,141]/ attr[148,158|160,165|159,160|165,166]" attr[167,168|170,198|169,170|198,199]" open[142,201|143,147|199,200]/ attr[211,217|219,239|218,219|239,240]" open[201,242|202,210|240,241]/ close[242,248|244,247] end=248
```

## parses: tree

```
Document[0,248]
  childNodes: Element[0,248] name="svg" name[1,4] content[40,242] startTag[0,40] endTag[242,248]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,142] name="rect" selfClosing name[41,45] content[142,142] startTag[40,142]
      attributes[0]: Attribute[46,72] name="x" value="+09007199254740993.000" name[46,47] value[49,71]
      attributes[1]: Attribute[73,86] name="y" value="-000.0000" name[73,74] value[76,85]
      attributes[2]: Attribute[87,119] name="width" value="000.12345678912345678900" name[87,92] value[94,118]
      attributes[3]: Attribute[120,140] name="height" value="+000.00e+03" name[120,126] value[128,139]
    childNodes[1]: Element[142,201] name="path" selfClosing name[143,147] content[201,201] startTag[142,201]
      attributes[0]: Attribute[148,166] name="pathLength" value="001px" name[148,158] value[160,165]
      attributes[1]: Attribute[167,199] name="d" value="M000.00 000.00L001.00 002.00" name[167,168] value[170,198]
    childNodes[2]: Element[201,242] name="polyline" selfClosing name[202,210] content[242,242] startTag[201,242]
      attributes: Attribute[211,240] name="points" value="001e+02, +002.00E-02" name[211,217] value[219,239]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect
  x="+09007199254740993.000" y="-000.0000" width="000.12345678912345678900"
  height="+000.00e+03"
/><path pathLength="001px" d="M000.00 000.00L001.00 002.00"/><polyline points="001e+02, +002.00E-02"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect x="+09007199254740993.000" y="-000.0000" width="000.12345678912345678900" height="+000.00e+03"/><path pathLength="001px" d="M000.00 000.00L001.00 002.00"/><polyline points="001e+02, +002.00E-02"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect x="+09007199254740993.000" y="-000.0000" width="000.12345678912345678900" height="+000.00e+03"/><path pathLength="001px" d="M000.00 000.00L001.00 002.00"/><polyline points="001e+02, +002.00E-02"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect x="9007199254740993" y="-0" width=".123456789123456789" height="0"/><path pathLength="001px" d="M000.00 000.00L001.00 002.00"/><polyline points="100 +002.00E-02"/></svg>
```
