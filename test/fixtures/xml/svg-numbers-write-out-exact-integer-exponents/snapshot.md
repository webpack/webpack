## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[47,48|50,53|49,50|53,54]" attr[55,56|58,69|57,58|69,70]" attr[71,76|78,82|77,78|82,83]" attr[84,90|92,96|91,92|96,97]" open[41,99|42,46|97,98]/ text[99,100] attr[106,107|109,114|108,109|114,115]" attr[116,117|119,137|118,119|137,138]" attr[139,144|146,151|145,146|151,152]" attr[153,159|161,166|160,161|166,167]" open[100,169|101,105|167,168]/ text[169,170] attr[176,177|179,194|178,179|194,195]" attr[196,197|199,209|198,199|209,210]" attr[211,216|218,227|217,218|227,228]" open[170,230|171,175|228,229]/ text[230,231] attr[241,247|249,280|248,249|280,281]" open[231,283|232,240|281,282]/ text[283,284] attr[293,299|301,309|300,301|309,310]" open[284,312|285,292|310,311]/ text[312,313] attr[318,325|327,334|326,327|334,335]" open[313,337|314,317|335,336]/ text[337,338] close[338,344|340,343] text[344,345] end=345
```

## parses: tree

```
Document[0,345]
  childNodes: Element[0,344] name="svg" name[1,4] content[40,338] startTag[0,40] endTag[338,344]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,99] name="rect" selfClosing name[42,46] content[99,99] startTag[41,99]
      attributes[0]: Attribute[47,54] name="x" value="1e1" name[47,48] value[50,53]
      attributes[1]: Attribute[55,70] name="y" value="+002.00E+01" name[55,56] value[58,69]
      attributes[2]: Attribute[71,83] name="width" value="-0e3" name[71,76] value[78,82]
      attributes[3]: Attribute[84,97] name="height" value="1e15" name[84,90] value[92,96]
    childNodes[2]: Text[99,100] value="\n"
    childNodes[3]: Element[100,169] name="rect" selfClosing name[101,105] content[169,169] startTag[100,169]
      attributes[0]: Attribute[106,115] name="x" value="0e999" name[106,107] value[109,114]
      attributes[1]: Attribute[116,138] name="y" value="9007199254740993e0" name[116,117] value[119,137]
      attributes[2]: Attribute[139,152] name="width" value="1.5e1" name[139,144] value[146,151]
      attributes[3]: Attribute[153,167] name="height" value="-1e-1" name[153,159] value[161,166]
    childNodes[4]: Text[169,170] value="\n"
    childNodes[5]: Element[170,230] name="rect" selfClosing name[171,175] content[230,230] startTag[170,230]
      attributes[0]: Attribute[176,195] name="x" value="+000123456789e1" name[176,177] value[179,194]
      attributes[1]: Attribute[196,210] name="y" value="16777216e0" name[196,197] value[199,209]
      attributes[2]: Attribute[211,228] name="width" value="1677721e1" name[211,216] value[218,227]
    childNodes[6]: Text[230,231] value="\n"
    childNodes[7]: Element[231,283] name="polyline" selfClosing name[232,240] content[283,283] startTag[231,283]
      attributes: Attribute[241,281] name="points" value="20 ,10 50 40 30.5-1e1 , 2E+1 10" name[241,247] value[249,280]
    childNodes[8]: Text[283,284] value="\n"
    childNodes[9]: Element[284,312] name="polygon" selfClosing name[285,292] content[312,312] startTag[284,312]
      attributes: Attribute[293,310] name="points" value="1 2+03 4" name[293,299] value[301,309]
    childNodes[10]: Text[312,313] value="\n"
    childNodes[11]: Element[313,337] name="svg" selfClosing name[314,317] content[337,337] startTag[313,337]
      attributes: Attribute[318,335] name="viewBox" value="0-1 2 3" name[318,325] value[327,334]
    childNodes[12]: Text[337,338] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<rect x="1e1" y="+002.00E+01" width="-0e3" height="1e15"/>
<rect x="0e999" y="9007199254740993e0" width="1.5e1" height="-1e-1"/>
<rect x="+000123456789e1" y="16777216e0" width="1677721e1"/>
<polyline points="20 ,10 50 40 30.5-1e1 , 2E+1 10"/>
<polygon points="1 2+03 4"/>
<svg viewBox="0-1 2 3"/>
</svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<rect x="10" y="20" width="-0" height="1e15"/>
<rect x="0e999" y="9007199254740993e0" width="1.5e1" height="-1e-1"/>
<rect x="+000123456789e1" y="16777216" width="16777210"/>
<polyline points="20 10 50 40 30.5 -10 20 10"/>
<polygon points="1 2+03 4"/>
<svg viewBox="0-1 2 3"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<rect x="1e1" y="+002.00E+01" width="-0e3" height="1e15"/>
<rect x="0e999" y="9007199254740993e0" width="1.5e1" height="-1e-1"/>
<rect x="+000123456789e1" y="16777216e0" width="1677721e1"/>
<polyline points="20 ,10 50 40 30.5-1e1 , 2E+1 10"/>
<polygon points="1 2+03 4"/>
<svg viewBox="0-1 2 3"/>
</svg>

```
