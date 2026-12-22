## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[43,48|50,65|49,50|65,66]" open[40,67|41,42] attr[73,74|76,80|75,76|80,81]" open[67,83|68,72|81,82]/ close[83,87|85,86] attr[90,95|97,118|96,97|118,119]" open[87,120|88,89] attr[126,127|129,133|128,129|133,134]" open[120,136|121,125|134,135]/ close[136,140|138,139] attr[143,148|150,167|149,150|167,168]" open[140,169|141,142] attr[175,176|178,182|177,178|182,183]" open[169,185|170,174|183,184]/ close[185,189|187,188] attr[192,197|199,215|198,199|215,216]" open[189,217|190,191] attr[223,224|226,230|225,226|230,231]" open[217,233|218,222|231,232]/ close[233,237|235,236] attr[240,245|247,264|246,247|264,265]" open[237,266|238,239] attr[272,273|275,279|274,275|279,280]" open[266,282|267,271|280,281]/ close[282,286|284,285] attr[289,294|296,309|295,296|309,310]" open[286,311|287,288] attr[317,318|320,324|319,320|324,325]" open[311,327|312,316|325,326]/ close[327,331|329,330] open[331,337|332,336] open[337,340|338,339] comment[340,348|344,345|340,344]<!-- attr[354,355|357,361|356,357|361,362]" open[348,364|349,353|362,363]/ text[364,368] close[368,372|370,371] open[372,375|373,374] attr[381,382|384,388|383,384|388,389]" open[375,391|376,380|389,390]/ text[391,392] close[392,396|394,395] close[396,403|398,402] attr[406,410|412,415|411,412|415,416]" open[403,417|404,405] attr[423,424|426,430|425,426|430,431]" attr[432,436|438,442|437,438|442,443]" open[417,445|418,422|443,444]/ attr[451,452|454,458|453,454|458,459]" open[445,461|446,450|459,460]/ close[461,465|463,464] close[465,471|467,470] end=471
```

## parses: tree

```
Document[0,471]
  childNodes: Element[0,471] name="svg" name[1,4] content[40,465] startTag[0,40] endTag[465,471]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,87] name="g" name[41,42] content[67,83] startTag[40,67] endTag[83,87]
      attributes: Attribute[43,66] name="style" value="stroke-width:-1" name[43,48] value[50,65]
      childNodes: Element[67,83] name="path" selfClosing name[68,72] content[83,83] startTag[67,83]
        attributes: Attribute[73,81] name="d" value="M0 0" name[73,74] value[76,80]
    childNodes[1]: Element[87,140] name="g" name[88,89] content[120,136] startTag[87,120] endTag[136,140]
      attributes: Attribute[90,119] name="style" value="stroke-miterlimit:0.5" name[90,95] value[97,118]
      childNodes: Element[120,136] name="path" selfClosing name[121,125] content[136,136] startTag[120,136]
        attributes: Attribute[126,134] name="d" value="M0 0" name[126,127] value[129,133]
    childNodes[2]: Element[140,189] name="g" name[141,142] content[169,185] startTag[140,169] endTag[185,189]
      attributes: Attribute[143,168] name="style" value="letter-spacing:5%" name[143,148] value[150,167]
      childNodes: Element[169,185] name="path" selfClosing name[170,174] content[185,185] startTag[169,185]
        attributes: Attribute[175,183] name="d" value="M0 0" name[175,176] value[178,182]
    childNodes[3]: Element[189,237] name="g" name[190,191] content[217,233] startTag[189,217] endTag[233,237]
      attributes: Attribute[192,216] name="style" value="stroke-width:1e2" name[192,197] value[199,215]
      childNodes: Element[217,233] name="path" selfClosing name[218,222] content[233,233] startTag[217,233]
        attributes: Attribute[223,231] name="d" value="M0 0" name[223,224] value[226,230]
    childNodes[4]: Element[237,286] name="g" name[238,239] content[266,282] startTag[237,266] endTag[282,286]
      attributes: Attribute[240,265] name="style" value="stroke-width:2.50" name[240,245] value[247,264]
      childNodes: Element[266,282] name="path" selfClosing name[267,271] content[282,282] startTag[266,282]
        attributes: Attribute[272,280] name="d" value="M0 0" name[272,273] value[275,279]
    childNodes[5]: Element[286,331] name="g" name[287,288] content[311,327] startTag[286,311] endTag[327,331]
      attributes: Attribute[289,310] name="style" value="fill:var(--a)" name[289,294] value[296,309]
      childNodes: Element[311,327] name="path" selfClosing name[312,316] content[327,327] startTag[311,327]
        attributes: Attribute[317,325] name="d" value="M0 0" name[317,318] value[320,324]
    childNodes[6]: Element[331,403] name="defs" name[332,336] content[337,396] startTag[331,337] endTag[396,403]
      childNodes[0]: Element[337,372] name="g" name[338,339] content[340,368] startTag[337,340] endTag[368,372]
        childNodes[0]: Comment[340,348] value="c"
        childNodes[1]: Element[348,364] name="path" selfClosing name[349,353] content[364,364] startTag[348,364]
          attributes: Attribute[354,362] name="d" value="M0 0" name[354,355] value[357,361]
        childNodes[2]: Text[364,368] value="text"
      childNodes[1]: Element[372,396] name="g" name[373,374] content[375,392] startTag[372,375] endTag[392,396]
        childNodes[0]: Element[375,391] name="path" selfClosing name[376,380] content[391,391] startTag[375,391]
          attributes: Attribute[381,389] name="d" value="M0 0" name[381,382] value[384,388]
        childNodes[1]: Text[391,392] value=" "
    childNodes[7]: Element[403,465] name="g" name[404,405] content[417,461] startTag[403,417] endTag[461,465]
      attributes: Attribute[406,416] name="fill" value="red" name[406,410] value[412,415]
      childNodes[0]: Element[417,445] name="path" selfClosing name[418,422] content[445,445] startTag[417,445]
        attributes[0]: Attribute[423,431] name="d" value="M0 0" name[423,424] value[426,430]
        attributes[1]: Attribute[432,443] name="fill" value="blue" name[432,436] value[438,442]
      childNodes[1]: Element[445,461] name="path" selfClosing name[446,450] content[461,461] startTag[445,461]
        attributes: Attribute[451,459] name="d" value="M0 1" name[451,452] value[454,458]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="stroke-width:-1"><path d="M0 0"/></g><g style="stroke-miterlimit:0.5"><path d="M0 0"/></g><g style="letter-spacing:5%"><path d="M0 0"/></g><g style="stroke-width:1e2"><path d="M0 0"/></g><g style="stroke-width:2.50"><path d="M0 0"/></g><g style="fill:var(--a)"><path d="M0 0"/></g><defs><g><!--c--><path d="M0 0"/>text</g><g><path d="M0 0"/> </g></defs><g fill="red"><path d="M0 0" fill="blue"/><path d="M0 1"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="stroke-width:-1"><path d="M0 0"/></g><g style="stroke-miterlimit:0.5"><path d="M0 0"/></g><g style="letter-spacing:5%"><path d="M0 0"/></g><g style="stroke-width:1e2"><path d="M0 0"/></g><g style="stroke-width:2.50"><path d="M0 0"/></g><g style="fill:var(--a)"><path d="M0 0"/></g><defs><g><path d="M0 0"/>text</g><g><path d="M0 0"/> </g></defs><g fill="red"><path d="M0 0" fill="blue"/><path d="M0 1"/></g></svg>
```

## prints {"mode":"minify","cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g style="stroke-width:-1"><path d="M0 0"/></g><g style="stroke-miterlimit:0.5"><path d="M0 0"/></g><g style="letter-spacing:5%"><path d="M0 0"/></g><g style="stroke-width:1e2"><path d="M0 0"/></g><path d="M0 0" stroke-width="2.50"/><g style="fill:var(--a)"><path d="M0 0"/></g><defs>text</defs><g fill="red"><path d="M0 0" fill="blue"/><path d="M0 1"/></g></svg>
```
