## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] attr[54,56|58,59|57,58|59,60]" open[46,61|47,53] attr[69,70|72,73|71,72|73,74]" open[61,76|62,68|74,75]/ close[76,85|78,84] text[85,87] attr[95,97|99,100|98,99|100,101]" open[87,103|88,94|101,102]/ attr[111,113|115,116|114,115|116,117]" open[103,118|104,110] attr[124,125|127,135|126,127|135,136]" open[118,138|119,123|136,137]/ close[138,147|140,146] close[147,154|149,153] attr[159,163|165,167|164,165|167,168]" open[154,170|155,158|168,169]/ attr[178,180|182,183|181,182|183,184]" open[170,186|171,177|184,185]/ attr[194,196|198,199|197,198|199,200]" open[186,202|187,193|200,201]/ open[202,208|203,207] text[208,212] close[212,219|214,218] attr[227,229|231,232|230,231|232,233]" open[219,235|220,226|233,234]/ attr[243,245|247,248|246,247|248,249]" open[235,251|236,242|249,250]/ close[251,257|253,256] end=257
```

## parses: tree

```
Document[0,257]
  childNodes: Element[0,257] name="svg" name[1,4] content[40,251] startTag[0,40] endTag[251,257]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,154] name="defs" name[41,45] content[46,147] startTag[40,46] endTag[147,154]
      childNodes[0]: Element[46,85] name="symbol" name[47,53] content[61,76] startTag[46,61] endTag[76,85]
        attributes: Attribute[54,60] name="id" value="a" name[54,56] value[58,59]
        childNodes: Element[61,76] name="circle" selfClosing name[62,68] content[76,76] startTag[61,76]
          attributes: Attribute[69,74] name="r" value="2" name[69,70] value[72,73]
      childNodes[1]: Text[85,87] value=" \n"
      childNodes[2]: Element[87,103] name="symbol" selfClosing name[88,94] content[103,103] startTag[87,103]
        attributes: Attribute[95,101] name="id" value="m" name[95,97] value[99,100]
      childNodes[3]: Element[103,147] name="symbol" name[104,110] content[118,138] startTag[103,118] endTag[138,147]
        attributes: Attribute[111,117] name="id" value="z" name[111,113] value[115,116]
        childNodes: Element[118,138] name="path" selfClosing name[119,123] content[138,138] startTag[118,138]
          attributes: Attribute[124,136] name="d" value="M0 0L1 1" name[124,125] value[127,135]
    childNodes[1]: Element[154,170] name="use" selfClosing name[155,158] content[170,170] startTag[154,170]
      attributes: Attribute[159,168] name="href" value="#z" name[159,163] value[165,167]
    childNodes[2]: Element[170,186] name="symbol" selfClosing name[171,177] content[186,186] startTag[170,186]
      attributes: Attribute[178,184] name="id" value="b" name[178,180] value[182,183]
    childNodes[3]: Element[186,202] name="symbol" selfClosing name[187,193] content[202,202] startTag[186,202]
      attributes: Attribute[194,200] name="id" value="c" name[194,196] value[198,199]
    childNodes[4]: Element[202,219] name="text" name[203,207] content[208,212] startTag[202,208] endTag[212,219]
      childNodes: Text[208,212] value="keep"
    childNodes[5]: Element[219,235] name="symbol" selfClosing name[220,226] content[235,235] startTag[219,235]
      attributes: Attribute[227,233] name="id" value="d" name[227,229] value[231,232]
    childNodes[6]: Element[235,251] name="symbol" selfClosing name[236,242] content[251,251] startTag[235,251]
      attributes: Attribute[243,249] name="id" value="e" name[243,245] value[247,248]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="a"><circle r="2"/></symbol> 
<symbol id="m"/><symbol id="z"><path d="M0 0L1 1"/></symbol></defs><use href="#z"/><symbol id="b"/><symbol id="c"/><text>keep</text><symbol id="d"/><symbol id="e"/></svg>
```
