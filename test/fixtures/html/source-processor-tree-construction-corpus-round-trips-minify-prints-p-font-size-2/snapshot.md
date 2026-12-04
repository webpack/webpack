## tokenizes: tokens

```
open[0,3|1,2] attr[9,13|14,15] open[3,16|4,8] attr[22,26|27,28] open[16,29|17,21] attr[35,39|40,41] open[29,42|30,34] attr[48,52|53,54] open[42,55|43,47] attr[61,65|66,67] open[55,68|56,60] close[68,75|70,74] close[75,82|77,81] close[82,89|84,88] close[89,96|91,95] close[96,103|98,102] open[103,106|104,105] attr[112,116|117,118] open[106,119|107,111] attr[125,129|130,131] open[119,132|120,124] attr[138,142|143,144] open[132,145|133,137] attr[151,155|156,157] open[145,158|146,150] text[158,159] close[159,166|161,165] close[166,173|168,172] close[173,180|175,179] close[180,187|182,186] end=187
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,103] name="p" name[1,2] content[3,103] startTag[0,3]
        childNodes: Element[3,96] name="font" name[4,8] content[16,89] startTag[3,16] endTag[89,96]
          attributes: Attribute[9,15] name="size" value="4" name[9,13] value[14,15]
          childNodes: Element[16,96] name="font" name[17,21] content[29,89] startTag[16,29] endTag[89,96]
            attributes: Attribute[22,28] name="size" value="4" name[22,26] value[27,28]
            childNodes: Element[29,89] name="font" name[30,34] content[42,82] startTag[29,42] endTag[82,89]
              attributes: Attribute[35,41] name="size" value="4" name[35,39] value[40,41]
              childNodes: Element[42,82] name="font" name[43,47] content[55,75] startTag[42,55] endTag[75,82]
                attributes: Attribute[48,54] name="size" value="5" name[48,52] value[53,54]
                childNodes: Element[55,75] name="font" name[56,60] content[68,68] startTag[55,68] endTag[68,75]
                  attributes: Attribute[61,67] name="size" value="4" name[61,65] value[66,67]
      childNodes[1]: Element[103,187] name="p" name[104,105] content[106,187] startTag[103,106]
        childNodes: Element[106,187] name="font" name[107,111] content[119,180] startTag[106,119] endTag[180,187]
          attributes: Attribute[112,118] name="size" value="4" name[112,116] value[117,118]
          childNodes: Element[119,180] name="font" name[120,124] content[132,173] startTag[119,132] endTag[173,180]
            attributes: Attribute[125,131] name="size" value="4" name[125,129] value[130,131]
            childNodes: Element[132,173] name="font" name[133,137] content[145,166] startTag[132,145] endTag[166,173]
              attributes: Attribute[138,144] name="size" value="5" name[138,142] value[143,144]
              childNodes: Element[145,166] name="font" name[146,150] content[158,159] startTag[145,158] endTag[159,166]
                attributes: Attribute[151,157] name="size" value="4" name[151,155] value[156,157]
                childNodes: Text[158,159] value="X"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p><font size=4><font size=4><font size=4><font size=5><font size=4></font></font></font></font></font><p><font size=4><font size=4><font size=5><font size=4>X</font></font></font></font>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,103] name="p" name[1,2] content[3,103] startTag[0,3]
        childNodes: Element[3,96] name="font" name[4,8] content[16,89] startTag[3,16] endTag[89,96]
          attributes: Attribute[9,15] name="size" value="4" name[9,13] value[14,15]
          childNodes: Element[16,96] name="font" name[17,21] content[29,89] startTag[16,29] endTag[89,96]
            attributes: Attribute[22,28] name="size" value="4" name[22,26] value[27,28]
            childNodes: Element[29,89] name="font" name[30,34] content[42,82] startTag[29,42] endTag[82,89]
              attributes: Attribute[35,41] name="size" value="4" name[35,39] value[40,41]
              childNodes: Element[42,82] name="font" name[43,47] content[55,75] startTag[42,55] endTag[75,82]
                attributes: Attribute[48,54] name="size" value="5" name[48,52] value[53,54]
                childNodes: Element[55,75] name="font" name[56,60] content[68,68] startTag[55,68] endTag[68,75]
                  attributes: Attribute[61,67] name="size" value="4" name[61,65] value[66,67]
      childNodes[1]: Element[103,187] name="p" name[104,105] content[106,187] startTag[103,106]
        childNodes: Element[106,187] name="font" name[107,111] content[119,180] startTag[106,119] endTag[180,187]
          attributes: Attribute[112,118] name="size" value="4" name[112,116] value[117,118]
          childNodes: Element[119,180] name="font" name[120,124] content[132,173] startTag[119,132] endTag[173,180]
            attributes: Attribute[125,131] name="size" value="4" name[125,129] value[130,131]
            childNodes: Element[132,173] name="font" name[133,137] content[145,166] startTag[132,145] endTag[166,173]
              attributes: Attribute[138,144] name="size" value="5" name[138,142] value[143,144]
              childNodes: Element[145,166] name="font" name[146,150] content[158,159] startTag[145,158] endTag[159,166]
                attributes: Attribute[151,157] name="size" value="4" name[151,155] value[156,157]
                childNodes: Text[158,159] value="X"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```
