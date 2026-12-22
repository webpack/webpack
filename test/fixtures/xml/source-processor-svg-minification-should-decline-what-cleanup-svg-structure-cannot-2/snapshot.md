## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] comment[46,54|50,51|46,50]<!-- text[54,55] attr[71,73|75,76|74,75|76,77]" open[55,79|56,70|77,78]/ close[79,86|81,85] open[86,92|87,91] text[92,97] attr[113,115|117,118|116,117|118,119]" open[97,121|98,112|119,120]/ close[121,128|123,127] open[128,134|129,133] attr[139,146|148,153|147,148|153,154]" open[134,156|135,138|154,155]/ close[156,163|158,162] open[163,169|164,168] text[169,170] close[170,177|172,176] close[177,183|179,182] end=183
```

## parses: tree

```
Document[0,183]
  childNodes: Element[0,183] name="svg" name[1,4] content[40,177] startTag[0,40] endTag[177,183]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,86] name="defs" name[41,45] content[46,79] startTag[40,46] endTag[79,86]
      childNodes[0]: Comment[46,54] value="c"
      childNodes[1]: Text[54,55] value=" "
      childNodes[2]: Element[55,79] name="linearGradient" selfClosing name[56,70] content[79,79] startTag[55,79]
        attributes: Attribute[71,77] name="id" value="g" name[71,73] value[75,76]
    childNodes[1]: Element[86,128] name="defs" name[87,91] content[92,121] startTag[86,92] endTag[121,128]
      childNodes[0]: Text[92,97] value=" text"
      childNodes[1]: Element[97,121] name="linearGradient" selfClosing name[98,112] content[121,121] startTag[97,121]
        attributes: Attribute[113,119] name="id" value="h" name[113,115] value[117,118]
    childNodes[2]: Element[128,163] name="defs" name[129,133] content[134,156] startTag[128,134] endTag[156,163]
      childNodes: Element[134,156] name="x:y" selfClosing name[135,138] content[156,156] startTag[134,156]
        attributes: Attribute[139,154] name="xmlns:x" value="urn:x" name[139,146] value[148,153]
    childNodes[3]: Element[163,177] name="defs" name[164,168] content[169,170] startTag[163,169] endTag[170,177]
      childNodes: Text[169,170] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><!--c--> <linearGradient id="g"/></defs><defs> text<linearGradient id="h"/></defs><defs><x:y xmlns:x="urn:x"/></defs><defs>
</defs></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs> <linearGradient id="g"/></defs><defs> text<linearGradient id="h"/></defs><defs><x:y xmlns:x="urn:x"/></defs><defs>
</defs></svg>
```

## prints {"mode":"minify","cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"> <linearGradient id="g"/><defs> text<linearGradient id="h"/></defs><defs><x:y xmlns:x="urn:x"/></defs><defs>
</defs></svg>
```
