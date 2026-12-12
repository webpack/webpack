## tokenizes: tokens

```
open[0,6|1,5] text[6,9] close[9,16|11,15] text[16,17] open[17,23|18,22] text[23,27] close[27,34|29,33] text[34,35] open[35,41|36,40] text[41,45] close[45,52|47,51] text[52,53] open[53,59|54,58] text[59,64] close[64,71|66,70] text[71,73] open[73,78|74,77] text[78,81] close[81,87|83,86] text[87,88] open[88,93|89,92] text[93,97] close[97,103|99,102] text[103,104] open[104,109|105,108] text[109,113] close[113,119|115,118] text[119,120] open[120,125|121,124] text[125,130] close[130,136|132,135] text[136,137] end=137
```

## parses: tree

```
Document[0,137]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="span" name[1,5] content[6,9] startTag[0,6] endTag[9,16]
        childNodes: Text[6,9] value="123"
      childNodes[1]: Text[16,17] value="\n"
      childNodes[2]: Element[17,34] name="span" name[18,22] content[23,27] startTag[17,23] endTag[27,34]
        childNodes: Text[23,27] value="\n123"
      childNodes[3]: Text[34,35] value="\n"
      childNodes[4]: Element[35,52] name="span" name[36,40] content[41,45] startTag[35,41] endTag[45,52]
        childNodes: Text[41,45] value="123\n"
      childNodes[5]: Text[52,53] value="\n"
      childNodes[6]: Element[53,71] name="span" name[54,58] content[59,64] startTag[53,59] endTag[64,71]
        childNodes: Text[59,64] value="\n123\n"
      childNodes[7]: Text[71,73] value="\n\n"
      childNodes[8]: Element[73,87] name="div" name[74,77] content[78,81] startTag[73,78] endTag[81,87]
        childNodes: Text[78,81] value="123"
      childNodes[9]: Text[87,88] value="\n"
      childNodes[10]: Element[88,103] name="div" name[89,92] content[93,97] startTag[88,93] endTag[97,103]
        childNodes: Text[93,97] value="\n123"
      childNodes[11]: Text[103,104] value="\n"
      childNodes[12]: Element[104,119] name="div" name[105,108] content[109,113] startTag[104,109] endTag[113,119]
        childNodes: Text[109,113] value="123\n"
      childNodes[13]: Text[119,120] value="\n"
      childNodes[14]: Element[120,136] name="div" name[121,124] content[125,130] startTag[120,125] endTag[130,136]
        childNodes: Text[125,130] value="\n123\n"
      childNodes[15]: Text[136,137] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span>123</span>
<span>
123</span>
<span>123
</span>
<span>
123
</span>

<div>123</div>
<div>
123</div>
<div>123
</div>
<div>
123
</div>

```
