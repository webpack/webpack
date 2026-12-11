## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] open[42,49|43,48] text[49,121] close[121,129|123,128] text[129,131] open[131,134|132,133] open[134,137|135,136] open[137,140|138,139] open[140,143|141,142] open[143,146|144,145] open[146,149|147,148] open[149,152|150,151] open[152,155|153,154] open[155,158|156,157] open[158,161|159,160] open[161,164|162,163] open[164,167|165,166] open[167,170|168,169] open[170,173|171,172] open[173,176|174,175] open[176,179|177,178] open[179,182|180,181] open[182,185|183,184] open[185,188|186,187] open[188,191|189,190] open[191,194|192,193] open[194,197|195,196] open[197,200|198,199] open[200,203|201,202] open[203,206|204,205] open[206,209|207,208] open[209,212|210,211] open[212,215|213,214] open[215,218|216,217] open[218,221|219,220] open[221,224|222,223] open[224,227|225,226] open[227,234|228,232|232,233]/ close[234,238|236,237] close[238,242|240,241] close[242,246|244,245] close[246,250|248,249] close[250,254|252,253] close[254,258|256,257] close[258,262|260,261] close[262,266|264,265] close[266,270|268,269] close[270,274|272,273] close[274,278|276,277] close[278,282|280,281] close[282,286|284,285] close[286,290|288,289] close[290,294|292,293] close[294,298|296,297] close[298,302|300,301] close[302,306|304,305] close[306,310|308,309] close[310,314|312,313] close[314,318|316,317] close[318,322|320,321] close[322,326|324,325] close[326,330|328,329] close[330,334|332,333] close[334,338|336,337] close[338,342|340,341] close[342,346|344,345] close[346,350|348,349] close[350,354|352,353] close[354,358|356,357] close[358,362|360,361] text[362,363] close[363,369|365,368] text[369,370] end=370
```

## parses: tree

```
Document[0,370]
  childNodes: Element[0,369] name="svg" name[1,4] content[40,363] startTag[0,40] endTag[363,369]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,129] name="style" name[43,48] content[49,121] startTag[42,49] endTag[121,129]
      childNodes: Text[49,121] value=".missing g g g g g g g g g g g g g g g g{fill:red} g g rect{stroke:blue}"
    childNodes[2]: Text[129,131] value="\n\t"
    childNodes[3]: Element[131,362] name="g" name[132,133] content[134,358] startTag[131,134] endTag[358,362]
      childNodes: Element[134,358] name="g" name[135,136] content[137,354] startTag[134,137] endTag[354,358]
        childNodes: Element[137,354] name="g" name[138,139] content[140,350] startTag[137,140] endTag[350,354]
          childNodes: Element[140,350] name="g" name[141,142] content[143,346] startTag[140,143] endTag[346,350]
            childNodes: Element[143,346] name="g" name[144,145] content[146,342] startTag[143,146] endTag[342,346]
              childNodes: Element[146,342] name="g" name[147,148] content[149,338] startTag[146,149] endTag[338,342]
                childNodes: Element[149,338] name="g" name[150,151] content[152,334] startTag[149,152] endTag[334,338]
                  childNodes: Element[152,334] name="g" name[153,154] content[155,330] startTag[152,155] endTag[330,334]
                    childNodes: Element[155,330] name="g" name[156,157] content[158,326] startTag[155,158] endTag[326,330]
                      childNodes: Element[158,326] name="g" name[159,160] content[161,322] startTag[158,161] endTag[322,326]
                        childNodes: Element[161,322] name="g" name[162,163] content[164,318] startTag[161,164] endTag[318,322]
                          childNodes: Element[164,318] name="g" name[165,166] content[167,314] startTag[164,167] endTag[314,318]
                            childNodes: Element[167,314] name="g" name[168,169] content[170,310] startTag[167,170] endTag[310,314]
                              childNodes: Element[170,310] name="g" name[171,172] content[173,306] startTag[170,173] endTag[306,310]
                                childNodes: Element[173,306] name="g" name[174,175] content[176,302] startTag[173,176] endTag[302,306]
                                  childNodes: Element[176,302] name="g" name[177,178] content[179,298] startTag[176,179] endTag[298,302]
                                    childNodes: Element[179,298] name="g" name[180,181] content[182,294] startTag[179,182] endTag[294,298]
                                      childNodes: Element[182,294] name="g" name[183,184] content[185,290] startTag[182,185] endTag[290,294]
                                        childNodes: Element[185,290] name="g" name[186,187] content[188,286] startTag[185,188] endTag[286,290]
                                          childNodes: Element[188,286] name="g" name[189,190] content[191,282] startTag[188,191] endTag[282,286]
                                            childNodes: Element[191,282] name="g" name[192,193] content[194,278] startTag[191,194] endTag[278,282]
                                              childNodes: Element[194,278] name="g" name[195,196] content[197,274] startTag[194,197] endTag[274,278]
                                                childNodes: Element[197,274] name="g" name[198,199] content[200,270] startTag[197,200] endTag[270,274]
                                                  childNodes: Element[200,270] name="g" name[201,202] content[203,266] startTag[200,203] endTag[266,270]
                                                    childNodes: Element[203,266] name="g" name[204,205] content[206,262] startTag[203,206] endTag[262,266]
                                                      childNodes: Element[206,262] name="g" name[207,208] content[209,258] startTag[206,209] endTag[258,262]
                                                        childNodes: Element[209,258] name="g" name[210,211] content[212,254] startTag[209,212] endTag[254,258]
                                                          childNodes: Element[212,254] name="g" name[213,214] content[215,250] startTag[212,215] endTag[250,254]
                                                            childNodes: Element[215,250] name="g" name[216,217] content[218,246] startTag[215,218] endTag[246,250]
                                                              childNodes: Element[218,246] name="g" name[219,220] content[221,242] startTag[218,221] endTag[242,246]
                                                                childNodes: Element[221,242] name="g" name[222,223] content[224,238] startTag[221,224] endTag[238,242]
                                                                  childNodes: Element[224,238] name="g" name[225,226] content[227,234] startTag[224,227] endTag[234,238]
                                                                    childNodes: Element[227,234] name="rect" selfClosing name[228,232] content[234,234] startTag[227,234]
    childNodes[4]: Text[362,363] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.missing g g g g g g g g g g g g g g g g{fill:red} g g rect{stroke:blue}</style>
	<g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><rect/></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><rect style="stroke:blue"/></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<style>.missing g g g g g g g g g g g g g g g g{fill:red} g g rect{stroke:blue}</style>
	<g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><rect/></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g>
</svg>

```
