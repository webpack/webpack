## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" attr[9,10|12,16|11,12|16,17]" attr[18,19|21,22|20,21|22,23]" open[0,24|1,2] text[24,29] attr[32,33|35,36|34,35|36,37]" attr[38,39|41,46|40,41|46,47]" attr[48,49|51,52|50,51|52,53]' open[29,55|30,31|53,54]/ text[55,64] attr[67,68|70,71|69,70|71,72]" open[64,74|65,66|72,73]/ text[74,78] close[78,82|80,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,82] name="r" name[1,2] content[24,78] startTag[0,24] endTag[78,82]
    attributes[0]: Attribute[3,8] name="a" value="1" name[3,4] value[6,7]
    attributes[1]: Attribute[9,17] name="b" value="<" name[9,10] value[12,16]
    attributes[2]: Attribute[18,23] name="c" value="2" name[18,19] value[21,22]
    childNodes[0]: Text[24,29] value="&"
    childNodes[1]: Element[29,55] name="s" selfClosing name[30,31] content[55,55] startTag[29,55]
      attributes[0]: Attribute[32,37] name="d" value="3" name[32,33] value[35,36]
      attributes[1]: Attribute[38,47] name="e" value="&" name[38,39] value[41,46]
      attributes[2]: Attribute[48,53] name="f" value="4" name[48,49] value[51,52]
    childNodes[2]: Text[55,64] value="x & y"
    childNodes[3]: Element[64,74] name="t" selfClosing name[65,66] content[74,74] startTag[64,74]
      attributes: Attribute[67,72] name="g" value="5" name[67,68] value[70,71]
    childNodes[4]: Text[74,78] value=">"
```

## prints {"mode":"beautify"}: code

```
<r a="1" b="&lt;" c="2">&amp;<s d="3" e="&#38;" f='4'/>x &amp; y<t g="5"/>&gt;</r>
```

## prints {"mode":"minify"}: code

```
<r a="1" b="&lt;" c="2">&amp;<s d="3" e="&amp;" f="4"/>x &amp; y<t g="5"/>&gt;</r>
```
