## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,22|18,21] close[22,33|24,32] open[33,43|34,42] open[43,48|44,47] close[48,59|50,58] open[59,66|60,65] open[66,70|67,69] open[70,74|71,73] text[74,75] close[75,80|77,79] close[80,85|82,84] close[85,93|87,92] open[93,100|94,99] open[100,104|101,103] open[104,108|105,107] text[108,109] close[109,114|111,113] close[114,119|116,118] close[119,127|121,126] text[127,128] open[128,135|129,134] open[135,139|136,138] open[139,143|140,142] text[143,144] close[144,149|146,148] close[149,154|151,153] close[154,162|156,161] comment[162,173|166,170|162,166]<!-- open[173,180|174,179] open[180,184|181,183] open[184,188|185,187] text[188,189] close[189,194|191,193] close[194,199|196,198] close[199,207|201,206] close[207,215|209,214] end=215
```

## parses: tree

```
Document[0,215]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,215] name="table" name[1,6] content[7,207] startTag[0,7] endTag[207,215]
        childNodes[0]: Element[7,22] name="colgroup" name[8,16] content[17,22] startTag[7,17]
          childNodes: Element[17,22] name="col" selfClosing name[18,21] content[22,22] startTag[17,22]
        childNodes[1]: Element[33,48] name="colgroup" name[34,42] content[43,48] startTag[33,43]
          childNodes: Element[43,48] name="col" selfClosing name[44,47] content[48,48] startTag[43,48]
        childNodes[2]: Element[59,85] name="thead" name[60,65] content[66,85] startTag[59,66]
          childNodes: Element[66,80] name="tr" name[67,69] content[70,80] startTag[66,70]
            childNodes: Element[70,80] name="th" name[71,73] content[74,75] startTag[70,74] endTag[75,80]
              childNodes: Text[74,75] value="H"
        childNodes[3]: Element[93,119] name="tbody" name[94,99] content[100,119] startTag[93,100]
          childNodes: Element[100,114] name="tr" name[101,103] content[104,114] startTag[100,104]
            childNodes: Element[104,114] name="td" name[105,107] content[108,109] startTag[104,108] endTag[109,114]
              childNodes: Text[108,109] value="A"
        childNodes[4]: Text[127,128] value=" "
        childNodes[5]: Element[128,154] name="tbody" name[129,134] content[135,154] startTag[128,135]
          childNodes: Element[135,149] name="tr" name[136,138] content[139,149] startTag[135,139]
            childNodes: Element[139,149] name="td" name[140,142] content[143,144] startTag[139,143] endTag[144,149]
              childNodes: Text[143,144] value="B"
        childNodes[6]: Comment[162,173] value="keep"
        childNodes[7]: Element[173,199] name="tbody" name[174,179] content[180,199] startTag[173,180]
          childNodes: Element[180,194] name="tr" name[181,183] content[184,194] startTag[180,184]
            childNodes: Element[184,194] name="td" name[185,187] content[188,189] startTag[184,188] endTag[189,194]
              childNodes: Text[188,189] value="C"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table
  ><colgroup><col /></colgroup
  ><colgroup><col /></colgroup
  ><thead><tr><th>H</th></tr></thead
  ><tbody><tr><td>A</td></tr></tbody> <tbody><tr><td>B</td></tr></tbody
  ><!--keep--><tbody><tr><td>C</td></tr></tbody></table
>
```

## prints {"mode":"minify"}: code

```
<table><col><colgroup><col><thead><tr><th>H<tbody><tr><td>A</tbody> <tr><td>B<tbody><tr><td>C</table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><col></colgroup><colgroup><col></colgroup><thead><tr><th>H</th></tr></thead><tbody><tr><td>A</td></tr></tbody> <tbody><tr><td>B</td></tr></tbody><!--keep--><tbody><tr><td>C</td></tr></tbody></table>
```
