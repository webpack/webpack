## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] comment[43,51|47,48|43,47]<!-- text[51,52] open[52,58|53,57] attr[64,66|68,69|67,68|69,70]" open[58,72|59,63|70,71]/ attr[78,80|82,83|81,82|83,84]" open[72,86|73,77|84,85]/ close[86,93|88,92] close[93,97|95,96] open[97,100|98,99] open[100,106|101,105] attr[112,114|116,117|115,116|117,118]" open[106,120|107,111|118,119]/ close[120,127|122,126] text[127,131] close[131,135|133,134] open[135,138|136,137] open[138,144|139,143] attr[150,152|154,155|153,154|155,156]" open[144,158|145,149|156,157]/ close[158,165|160,164] attr[171,172|174,178|173,174|178,179]" open[165,181|166,170|179,180]/ close[181,185|183,184] close[185,191|187,190] end=191
```

## parses: tree

```
Document[0,191]
  childNodes: Element[0,191] name="svg" name[1,4] content[40,185] startTag[0,40] endTag[185,191]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,97] name="g" name[41,42] content[43,93] startTag[40,43] endTag[93,97]
      childNodes[0]: Comment[43,51] value="c"
      childNodes[1]: Text[51,52] value=" "
      childNodes[2]: Element[52,93] name="defs" name[53,57] content[58,86] startTag[52,58] endTag[86,93]
        childNodes[0]: Element[58,72] name="path" selfClosing name[59,63] content[72,72] startTag[58,72]
          attributes: Attribute[64,70] name="id" value="b" name[64,66] value[68,69]
        childNodes[1]: Element[72,86] name="path" selfClosing name[73,77] content[86,86] startTag[72,86]
          attributes: Attribute[78,84] name="id" value="a" name[78,80] value[82,83]
    childNodes[1]: Element[97,135] name="g" name[98,99] content[100,131] startTag[97,100] endTag[131,135]
      childNodes[0]: Element[100,127] name="defs" name[101,105] content[106,120] startTag[100,106] endTag[120,127]
        childNodes: Element[106,120] name="path" selfClosing name[107,111] content[120,120] startTag[106,120]
          attributes: Attribute[112,118] name="id" value="d" name[112,114] value[116,117]
      childNodes[1]: Text[127,131] value="text"
    childNodes[2]: Element[135,185] name="g" name[136,137] content[138,181] startTag[135,138] endTag[181,185]
      childNodes[0]: Element[138,165] name="defs" name[139,143] content[144,158] startTag[138,144] endTag[158,165]
        childNodes: Element[144,158] name="path" selfClosing name[145,149] content[158,158] startTag[144,158]
          attributes: Attribute[150,156] name="id" value="f" name[150,152] value[154,155]
      childNodes[1]: Element[165,181] name="path" selfClosing name[166,170] content[181,181] startTag[165,181]
        attributes: Attribute[171,179] name="d" value="M0 0" name[171,172] value[174,178]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><!--c--> <defs><path id="b"/><path id="a"/></defs></g><g><defs><path id="d"/></defs>text</g><g><defs><path id="f"/></defs><path d="M0 0"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g> <defs><path id="b"/><path id="a"/></defs></g><g><defs><path id="d"/></defs>text</g><g><defs><path id="f"/></defs><path d="M0 0"/></g></svg>
```

## prints {"mode":"minify","sortSvgDefinitions":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"> <defs><path id="b"/><path id="a"/></defs><defs><path id="d"/></defs>text<defs><path id="f"/></defs><path d="M0 0"/></svg>
```
