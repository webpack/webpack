## tokenizes: tokens

```
open[0,3|1,2] attr[9,13|14,15] open[3,16|4,8] attr[22,26|27,28] open[16,29|17,21] attr[35,39|40,41] open[29,42|30,34] attr[48,52|54,55|53,54|55,56]" open[42,57|43,47] attr[63,67|68,69] open[57,70|58,62] open[70,73|71,72] text[73,74] end=74
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,70] name="p" name[1,2] content[3,70] startTag[0,3]
        childNodes: Element[3,70] name="font" name[4,8] content[16,70] startTag[3,16]
          attributes: Attribute[9,15] name="size" value="4" name[9,13] value[14,15]
          childNodes: Element[16,70] name="font" name[17,21] content[29,70] startTag[16,29]
            attributes: Attribute[22,28] name="size" value="4" name[22,26] value[27,28]
            childNodes: Element[29,70] name="font" name[30,34] content[42,70] startTag[29,42]
              attributes: Attribute[35,41] name="size" value="4" name[35,39] value[40,41]
              childNodes: Element[42,70] name="font" name[43,47] content[57,70] startTag[42,57]
                attributes: Attribute[48,56] name="size" value="5" name[48,52] value[54,55]
                childNodes: Element[57,70] name="font" name[58,62] content[70,70] startTag[57,70]
                  attributes: Attribute[63,69] name="size" value="4" name[63,67] value[68,69]
      childNodes[1]: Element[70,74] name="p" name[71,72] content[73,74] startTag[70,73]
        childNodes: Element[0,0] name="font"
          attributes: Attribute[-1,-1] name="size" value="4"
          childNodes: Element[0,0] name="font"
            attributes: Attribute[-1,-1] name="size" value="4"
            childNodes: Element[0,0] name="font"
              attributes: Attribute[-1,-1] name="size" value="5"
              childNodes: Element[0,0] name="font"
                attributes: Attribute[-1,-1] name="size" value="4"
                childNodes: Text[73,74] value="X"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[70,73]:unexpected-end-tag warning[74,74]:expected-closing-tag-but-got-eof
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
      childNodes[0]: Element[0,70] name="p" name[1,2] content[3,70] startTag[0,3]
        childNodes: Element[3,70] name="font" name[4,8] content[16,70] startTag[3,16]
          attributes: Attribute[9,15] name="size" value="4" name[9,13] value[14,15]
          childNodes: Element[16,70] name="font" name[17,21] content[29,70] startTag[16,29]
            attributes: Attribute[22,28] name="size" value="4" name[22,26] value[27,28]
            childNodes: Element[29,70] name="font" name[30,34] content[42,70] startTag[29,42]
              attributes: Attribute[35,41] name="size" value="4" name[35,39] value[40,41]
              childNodes: Element[42,70] name="font" name[43,47] content[57,70] startTag[42,57]
                attributes: Attribute[48,56] name="size" value="5" name[48,52] value[54,55]
                childNodes: Element[57,70] name="font" name[58,62] content[70,70] startTag[57,70]
                  attributes: Attribute[63,69] name="size" value="4" name[63,67] value[68,69]
      childNodes[1]: Element[70,74] name="p" name[71,72] content[73,74] startTag[70,73]
        childNodes: Element[0,0] name="font"
          attributes: Attribute[-1,-1] name="size" value="4"
          childNodes: Element[0,0] name="font"
            attributes: Attribute[-1,-1] name="size" value="4"
            childNodes: Element[0,0] name="font"
              attributes: Attribute[-1,-1] name="size" value="5"
              childNodes: Element[0,0] name="font"
                attributes: Attribute[-1,-1] name="size" value="4"
                childNodes: Text[73,74] value="X"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[70,73]:unexpected-end-tag warning[74,74]:expected-closing-tag-but-got-eof
```
