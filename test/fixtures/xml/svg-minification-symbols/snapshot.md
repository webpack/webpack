## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,45|47,49|46,47|49,50]" attr[51,57|59,61|58,59|61,62]" attr[63,70|72,81|71,72|81,82]" open[0,83|1,4] open[83,89|84,88] attr[97,99|101,102|100,101|102,103]" attr[104,111|113,122|112,113|122,123]" open[89,124|90,96] attr[130,132|134,136|133,134|136,137]" attr[138,140|142,144|141,142|144,145]" attr[146,148|150,152|149,150|152,153]" attr[154,156|158,160|157,158|160,161]" attr[162,168|170,175|169,170|175,176]" attr[177,189|191,192|190,191|192,193]" open[124,195|125,129|193,194]/ close[195,204|197,203] attr[212,214|216,217|215,216|217,218]" attr[219,226|228,237|227,228|237,238]" open[204,239|205,211] attr[248,254|256,275|255,256|275,276]" attr[277,281|283,286|282,283|286,287]" open[239,289|240,247|287,288]/ close[289,298|291,297] close[298,305|300,304] attr[310,314|316,318|315,316|318,319]" open[305,321|306,309|319,320]/ attr[326,330|332,334|331,332|334,335]" open[321,337|322,325|335,336]/ close[337,343|339,342] text[343,344] end=344
```

## parses: tree

```
Document[0,344]
  childNodes: Element[0,343] name="svg" name[1,4] content[83,337] startTag[0,83] endTag[337,343]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,50] name="width" value="40" name[40,45] value[47,49]
    attributes[2]: Attribute[51,62] name="height" value="40" name[51,57] value[59,61]
    attributes[3]: Attribute[63,82] name="viewBox" value="0 0 40 40" name[63,70] value[72,81]
    childNodes[0]: Element[83,305] name="defs" name[84,88] content[89,298] startTag[83,89] endTag[298,305]
      childNodes[0]: Element[89,204] name="symbol" name[90,96] content[124,195] startTag[89,124] endTag[195,204]
        attributes[0]: Attribute[97,103] name="id" value="z" name[97,99] value[101,102]
        attributes[1]: Attribute[104,123] name="viewBox" value="0 0 40 40" name[104,111] value[113,122]
        childNodes: Element[124,195] name="line" selfClosing name[125,129] content[195,195] startTag[124,195]
          attributes[0]: Attribute[130,137] name="x1" value="10" name[130,132] value[134,136]
          attributes[1]: Attribute[138,145] name="y1" value="10" name[138,140] value[142,144]
          attributes[2]: Attribute[146,153] name="x2" value="30" name[146,148] value[150,152]
          attributes[3]: Attribute[154,161] name="y2" value="30" name[154,156] value[158,160]
          attributes[4]: Attribute[162,176] name="stroke" value="black" name[162,168] value[170,175]
          attributes[5]: Attribute[177,193] name="stroke-width" value="2" name[177,189] value[191,192]
      childNodes[1]: Element[204,298] name="symbol" name[205,211] content[239,289] startTag[204,239] endTag[289,298]
        attributes[0]: Attribute[212,218] name="id" value="a" name[212,214] value[216,217]
        attributes[1]: Attribute[219,238] name="viewBox" value="0 0 40 40" name[219,226] value[228,237]
        childNodes: Element[239,289] name="polygon" selfClosing name[240,247] content[289,289] startTag[239,289]
          attributes[0]: Attribute[248,276] name="points" value="5,5 35,5 35,35 5,35" name[248,254] value[256,275]
          attributes[1]: Attribute[277,287] name="fill" value="red" name[277,281] value[283,286]
    childNodes[1]: Element[305,321] name="use" selfClosing name[306,309] content[321,321] startTag[305,321]
      attributes: Attribute[310,319] name="href" value="#a" name[310,314] value[316,318]
    childNodes[2]: Element[321,337] name="use" selfClosing name[322,325] content[337,337] startTag[321,337]
      attributes: Attribute[326,335] name="href" value="#z" name[326,330] value[332,334]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"
><defs><symbol id="z" viewBox="0 0 40 40"><line x1="10" y1="10" x2="30" y2="30" stroke="black" stroke-width="2"/></symbol><symbol id="a" viewBox="0 0 40 40"><polygon points="5,5 35,5 35,35 5,35" fill="red"/></symbol></defs><use href="#a"/><use href="#z"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><defs><symbol id="z" viewBox="0 0 40 40"><line x1="10" y1="10" x2="30" y2="30" stroke="black" stroke-width="2"/></symbol><symbol id="a" viewBox="0 0 40 40"><polygon points="5,5 35,5 35,35 5,35" fill="red"/></symbol></defs><use href="#a"/><use href="#z"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><defs><symbol id="z" viewBox="0 0 40 40"><line x1="10" y1="10" x2="30" y2="30" stroke="black" stroke-width="2"/></symbol><symbol id="a" viewBox="0 0 40 40"><polygon points="5,5 35,5 35,35 5,35" fill="red"/></symbol></defs><use href="#a"/><use href="#z"/></svg>

```
