## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] attr[49,50|52,56|51,52|56,57]" attr[58,63|65,73|64,65|73,74]" open[43,76|44,48|74,75]/ attr[82,83|85,89|84,85|89,90]" attr[91,96|98,125|97,98|125,126]" open[76,128|77,81|126,127]/ attr[134,135|137,141|136,137|141,142]" attr[143,148|150,166|149,150|166,167]" open[128,169|129,133|167,168]/ attr[175,176|178,182|177,178|182,183]" attr[184,189|191,208|190,191|208,209]" open[169,211|170,174|209,210]/ close[211,215|213,214] attr[218,235|237,240|236,237|240,241]" open[215,242|216,217] attr[248,249|251,255|250,251|255,256]" attr[257,274|276,279|275,276|279,280]" open[242,282|243,247|280,281]/ close[282,286|284,285] close[286,292|288,291] end=292
```

## parses: tree

```
Document[0,292]
  childNodes: Element[0,292] name="svg" name[1,4] content[40,286] startTag[0,40] endTag[286,292]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,215] name="g" name[41,42] content[43,211] startTag[40,43] endTag[211,215]
      childNodes[0]: Element[43,76] name="path" selfClosing name[44,48] content[76,76] startTag[43,76]
        attributes[0]: Attribute[49,57] name="d" value="M0 0" name[49,50] value[52,56]
        attributes[1]: Attribute[58,74] name="style" value="fill:red" name[58,63] value[65,73]
      childNodes[1]: Element[76,128] name="path" selfClosing name[77,81] content[128,128] startTag[76,128]
        attributes[0]: Attribute[82,90] name="d" value="M0 0" name[82,83] value[85,89]
        attributes[1]: Attribute[91,126] name="style" value="fill:inherit;stroke-width:2" name[91,96] value[98,125]
      childNodes[2]: Element[128,169] name="path" selfClosing name[129,133] content[169,169] startTag[128,169]
        attributes[0]: Attribute[134,142] name="d" value="M0 0" name[134,135] value[137,141]
        attributes[1]: Attribute[143,167] name="style" value="visibility:bogus" name[143,148] value[150,166]
      childNodes[3]: Element[169,211] name="path" selfClosing name[170,174] content[211,211] startTag[169,211]
        attributes[0]: Attribute[175,183] name="d" value="M0 0" name[175,176] value[178,182]
        attributes[1]: Attribute[184,209] name="style" value="fill-rule:evenodd" name[184,189] value[191,208]
    childNodes[1]: Element[215,286] name="g" name[216,217] content[242,282] startTag[215,242] endTag[282,286]
      attributes: Attribute[218,241] name="stroke-miterlimit" value="0.5" name[218,235] value[237,240]
      childNodes: Element[242,282] name="path" selfClosing name[243,247] content[282,282] startTag[242,282]
        attributes[0]: Attribute[248,256] name="d" value="M0 0" name[248,249] value[251,255]
        attributes[1]: Attribute[257,280] name="stroke-miterlimit" value="0.5" name[257,274] value[276,279]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><path d="M0 0" style="fill:red"/><path d="M0 0" style="fill:inherit;stroke-width:2"/><path d="M0 0" style="visibility:bogus"/><path d="M0 0" style="fill-rule:evenodd"/></g><g stroke-miterlimit="0.5"><path d="M0 0" stroke-miterlimit="0.5"/></g></svg>
```

## prints {"mode":"minify","cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" fill="red"/><path d="M0 0" style="fill:inherit;stroke-width:2"/><path d="M0 0" style="visibility:bogus"/><path d="M0 0" fill-rule="evenodd"/><g stroke-miterlimit="0.5"><path d="M0 0"/></g></svg>
```
